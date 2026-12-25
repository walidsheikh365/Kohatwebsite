import type { Localized } from "@/i18n/config";

export interface HeroScene {
  id: string;
  /** Second of the film at the middle of the dissolve into this scene. */
  start: number;
  name: Localized<string>;
  place: Localized<string>;
  /** Footage the company does not own. */
  credit?: {
    author: string;
    site: "Pexels" | "Vecteezy";
    sourceUrl: string;
    licenceUrl: string;
    /** The licence requires a visible credit while the clip is on screen. */
    onScreen?: boolean;
  };
}

const pexels = { site: "Pexels", licenceUrl: "https://www.pexels.com/license/" } as const;

export const heroPosterAlt: Localized<string> = {
  en: "The Kohat Cement plant rising above green fields, with the hills of Kohat behind",
  ur: "سرسبز کھیتوں کے پار کوہاٹ سیمنٹ پلانٹ، پیچھے کوہاٹ کے پہاڑ",
};

/**
 * Scenes of the homepage film, in order. The film is cut by scripts/hero-film/build.mjs. It opens on the plant and
 * dissolves back into it, so the first scene's `start` is the moment it returns at the end of the loop.
 */
export const heroScenes: HeroScene[] = [
  {
    id: "plant",
    start: 31.2,
    name: { en: "Kohat Cement plant", ur: "کوہاٹ سیمنٹ پلانٹ" },
    place: { en: "Kohat", ur: "کوہاٹ" },
  },
  {
    id: "tarbela",
    start: 4.2,
    name: { en: "Tarbela Dam", ur: "تربیلا ڈیم" },
    place: { en: "Khyber Pakhtunkhwa", ur: "خیبر پختونخوا" },
    credit: { author: "Asif khan", ...pexels, sourceUrl: "https://www.pexels.com/video/tarbela-dam-19100583/" },
  },
  {
    id: "m2",
    start: 9.6,
    name: { en: "M-2 Motorway", ur: "ایم-2 موٹروے" },
    place: { en: "Salt Range", ur: "کوہستانِ نمک" },
    credit: {
      author: "aminrajput",
      site: "Vecteezy",
      sourceUrl:
        "https://www.vecteezy.com/video/89876774-aerial-drone-shot-of-lahore-islamabad-motorway-m2-passing-through-the-salt-range-in-pakistan",
      licenceUrl: "https://www.vecteezy.com/licensing-agreement",
      onScreen: true,
    },
  },
  {
    id: "tunnel",
    start: 15,
    name: { en: "Mountain tunnel", ur: "پہاڑی سرنگ" },
    place: { en: "Stock footage", ur: "اسٹاک فوٹیج" },
    credit: {
      author: "Sushant Lokhande",
      ...pexels,
      sourceUrl: "https://www.pexels.com/video/aerial-view-of-mountain-highway-tunnel-41601799/",
    },
  },
  {
    id: "trucks",
    start: 20.4,
    name: { en: "Cargo trucks", ur: "مال بردار ٹرک" },
    place: { en: "Balochistan", ur: "بلوچستان" },
    credit: {
      author: "Elements Interactive",
      ...pexels,
      sourceUrl: "https://www.pexels.com/video/trucks-moving-through-mountains-aerial-shot-27278646/",
    },
  },
  {
    id: "interchange",
    start: 25.8,
    name: { en: "Zero Point Interchange", ur: "زیرو پوائنٹ انٹرچینج" },
    place: { en: "Islamabad", ur: "اسلام آباد" },
    credit: {
      author: "Elements Interactive",
      ...pexels,
      sourceUrl: "https://www.pexels.com/video/aerial-shot-of-islamabad-from-zero-point-20197929/",
    },
  },
];

export function heroSceneAt(seconds: number): HeroScene {
  const [opening, ...rest] = heroScenes;
  if (seconds >= opening.start) return opening;
  return rest.findLast((scene) => scene.start <= seconds) ?? opening;
}

export function heroCreditAt(seconds: number): HeroScene["credit"] {
  // Credits cover both halves of the 1.6-second dissolve.
  const incoming = heroSceneAt(seconds + 0.8).credit;
  const outgoing = heroSceneAt(Math.max(0, seconds - 0.8)).credit;
  return incoming?.onScreen ? incoming : outgoing?.onScreen ? outgoing : undefined;
}
