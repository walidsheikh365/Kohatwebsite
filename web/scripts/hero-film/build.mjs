/**
 * Cuts the homepage hero film: one continuous loop whose last shot dissolves back into the first.
 *
 *   FFMPEG=/path/to/ffmpeg node scripts/hero-film/build.mjs <folder with the source clips>
 *
 * Name each clip <id>.mp4 (see `shots`; download pages are in src/content/hero.ts). The plant shot is a camera move
 * rendered from plant.webp: to use real drone footage, add plant.mp4 to the folder and give the shot a `from` time.
 * Keep the shot lengths in step with `start` in src/content/hero.ts.
 */
import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const FPS = 25;
const DISSOLVE = 1.6;
const ffmpeg = process.env.FFMPEG ?? "ffmpeg";
const here = fileURLToPath(new URL(".", import.meta.url));
const web = join(here, "../..");
const clips = process.argv[2];
if (!clips) throw new Error("Pass the folder that holds the source clips.");
const work = join(clips, "work");
mkdirSync(work, { recursive: true });

// `step` keeps every nth frame. Frames are then replayed at 25 fps, so nothing is duplicated and motion stays smooth.
const shots = [
  { id: "plant", seconds: 6.6, grade: "eq=saturation=0.95" },
  {
    id: "tarbela", seconds: 7, from: 0.4, step: 1,
    wide: "crop=1080:608:0:572", tall: "crop=1080:1920:0:0",
    grade: "eq=saturation=0.82:contrast=1.02:gamma=0.94,colorbalance=rm=0.03:bm=-0.03:rh=0.02:bh=-0.02",
    wideSharpen: "unsharp=5:5:0.6:5:5:0",
  },
  {
    id: "m2", seconds: 7, from: 24, step: 1,
    wide: "null", tall: "crop=810:1440:830:0",
    grade: "eq=saturation=0.9:contrast=1.04:gamma=0.98,colorbalance=rm=-0.05:gm=0.03:bm=-0.02",
  },
  {
    id: "tunnel", seconds: 7, from: 0.2, step: 2,
    wide: "null", tall: "crop=1215:2160:1700:0",
    grade: "eq=saturation=1.05:contrast=1.04:gamma=1.12,colorbalance=rm=0.02:rh=-0.02:gh=0.01",
  },
  {
    id: "trucks", seconds: 7, from: 9, step: 2,
    wide: "null", tall: "crop=608:1080:900:0",
    grade: "eq=saturation=1:contrast=0.92:gamma=0.98,colorbalance=rm=0.04:bm=-0.03:rh=0.02:bh=-0.03",
  },
  {
    id: "interchange", seconds: 7, from: 1, step: 1,
    wide: "null", tall: "crop=608:1080:560:0",
    grade: "eq=saturation=1.08:contrast=1.06:gamma=1.16,colorbalance=rm=0.02:bm=-0.02",
  },
];
const cuts = [
  { name: "wide", width: 1920, height: 1080, plantFocus: 0.5, h264: 29, av1: 40 },
  { name: "tall", width: 720, height: 1280, plantFocus: 0.93, h264: 28, av1: 40 },
];

const run = (args) => {
  const { status } = spawnSync(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", ...args], { stdio: "inherit" });
  if (status !== 0) throw new Error(`ffmpeg failed: ${args.join(" ")}`);
};
const lossless = ["-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "8", "-pix_fmt", "yuv420p"];
const bt709 = ["-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv"];

/**
 * Forward camera move over a still photo. Rows below the tree line are treated as ground running away from the camera,
 * so the fields pass faster than the plant and hills. Fractions are of the photo height.
 */
async function renderPlant(cut, seconds, grade, out) {
  const { data, info } = await sharp(join(here, "plant.webp")).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: sw, height: sh } = info;
  const { width: W, height: H } = cut;
  const viewW = Math.min(sw, (sh * W) / H);
  const viewH = (viewW * H) / W;
  const left = (sw - viewW) * cut.plantFocus;
  const top = (sh - viewH) / 2;
  const horizon = 0.44 * sh;
  const plantBase = 0.6 * sh;
  const targetX = left + 0.6 * viewW;
  const push = 0.05 / 1.05; // the plant grows by 5%

  const encoder = spawn(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24",
    "-s", `${W}x${H}`, "-r", String(FPS), "-i", "-", "-vf", `${grade},scale=out_color_matrix=bt709`, ...lossless, ...bt709, out],
    { stdio: ["pipe", "inherit", "inherit"] });
  const cubic = (t) => {
    const t2 = t * t, t3 = t2 * t;
    return [(-t3 + 2 * t2 - t) / 2, (3 * t3 - 5 * t2 + 2) / 2, (-3 * t3 + 4 * t2 + t) / 2, (t3 - t2) / 2];
  };
  const clamp = (v, max) => (v < 0 ? 0 : v > max ? max : v);
  const frames = Math.round(seconds * FPS);
  const row = new Float32Array(sw * 3);
  for (let f = 0; f < frames; f++) {
    const d = (push * f) / (frames - 1); // distance flown, in units of the distance to the plant
    const far = 1 / (1 - d);
    const ground = plantBase - horizon;
    const frame = Buffer.allocUnsafe(W * H * 3);
    for (let y = 0; y < H; y++) {
      const offset = top + ((y + 0.5) * viewH) / H - horizon;
      let zoom = far;
      if (offset > ground * far) {
        const distance = ground / offset + d;
        zoom = distance / (distance - d);
      }
      const sy = horizon + offset / zoom - 0.5;
      const y0 = Math.floor(sy);
      const wy = cubic(sy - y0);
      row.fill(0);
      for (let k = 0; k < 4; k++) {
        const base = clamp(y0 - 1 + k, sh - 1) * sw * 3;
        for (let i = 0; i < row.length; i++) row[i] += data[base + i] * wy[k];
      }
      for (let x = 0; x < W; x++) {
        const sx = targetX + (left + ((x + 0.5) * viewW) / W - targetX) / zoom - 0.5;
        const x0 = Math.floor(sx);
        const wx = cubic(sx - x0);
        const o = (y * W + x) * 3;
        for (let c = 0; c < 3; c++) {
          let v = 0;
          for (let k = 0; k < 4; k++) v += row[clamp(x0 - 1 + k, sw - 1) * 3 + c] * wx[k];
          frame[o + c] = clamp(Math.round(v), 255);
        }
      }
    }
    if (!encoder.stdin.write(frame)) await new Promise((resolve) => encoder.stdin.once("drain", resolve));
  }
  encoder.stdin.end();
  const code = await new Promise((resolve) => encoder.on("close", resolve));
  if (code !== 0) throw new Error("Rendering the plant shot failed.");
}

for (const cut of cuts) {
  const parts = [];
  for (const shot of shots) {
    const out = join(work, `${cut.name}-${shot.id}.mp4`);
    parts.push(out);
    const source = join(clips, `${shot.id}.mp4`);
    if (shot.id === "plant" && !existsSync(source)) {
      await renderPlant(cut, shot.seconds, shot.grade, out);
      continue;
    }
    const filters = [
      `select=not(mod(n\\,${shot.step}))`, `setpts=N/${FPS}/TB`, cut.name === "wide" ? shot.wide : shot.tall,
      `scale=${cut.width}:${cut.height}:flags=lanczos:out_color_matrix=bt709:out_range=tv`, "setsar=1", shot.grade,
      ...(cut.name === "wide" && shot.wideSharpen ? [shot.wideSharpen] : []),
    ];
    run(["-ss", String(shot.from), "-i", source, "-vf", filters.join(","), "-r", String(FPS),
      "-frames:v", String(Math.round(shot.seconds * FPS)), ...lossless, ...bt709, out]);
  }

  // The first shot is added again at the end; trimming one dissolve off the start makes the loop join invisible.
  const inputs = [...parts.map((file) => ["-i", file]), ["-t", String(DISSOLVE), "-i", parts[0]]];
  const chain = [];
  let last = "[0:v]";
  let end = shots[0].seconds;
  for (let i = 1; i < inputs.length; i++) {
    chain.push(`${last}[${i}:v]xfade=transition=fade:duration=${DISSOLVE}:offset=${(end - DISSOLVE).toFixed(3)}[x${i}]`);
    last = `[x${i}]`;
    if (i < shots.length) end += shots[i].seconds - DISSOLVE;
  }
  chain.push(`${last}trim=start=${DISSOLVE},setpts=PTS-STARTPTS,format=yuv420p[film]`);
  const master = join(work, `${cut.name}-master.mp4`);
  run([...inputs.flat(), "-filter_complex", chain.join(";"), "-map", "[film]", ...lossless, ...bt709, master]);

  const video = join(web, "public/videos", `hero-${cut.name}`);
  run(["-i", master, "-an", "-c:v", "libx264", "-preset", "veryslow", "-crf", String(cut.h264), "-profile:v", "high",
    "-pix_fmt", "yuv420p", "-g", "125", ...bt709, "-movflags", "+faststart", `${video}.mp4`]);
  run(["-i", master, "-an", "-c:v", "libaom-av1", "-crf", String(cut.av1), "-b:v", "0", "-cpu-used", "5", "-row-mt", "1",
    "-tiles", "2x2", "-g", "125", "-pix_fmt", "yuv420p", ...bt709, "-movflags", "+faststart", `${video}.av1.mp4`]);
  const still = join(work, `${cut.name}-poster.png`);
  run(["-i", master, "-frames:v", "1", still]);
  await sharp(still).webp({ quality: 80 }).toFile(join(web, "public/images", `hero-${cut.name}.webp`));
}
