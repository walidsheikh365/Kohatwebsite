"use client";

import { getImageProps } from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { heroPosterAlt, heroSceneAt, heroScenes } from "@/content/hero";
import type { Locale, Localized } from "@/i18n/config";

const labels: Localized<{ play: string; pause: string; video: string }> = {
  en: { play: "Play background video", pause: "Pause background video", video: "Video" },
  ur: { play: "پس منظر کی ویڈیو چلائیں", pause: "پس منظر کی ویڈیو روکیں", video: "ویڈیو" },
};

const phone = "(max-width: 640px) and (orientation: portrait)";
const videos = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/videos`;

const reducedMotion = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(reducedMotion);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
/** Visitors who asked for less motion or less data get the still photo until they press play. */
function prefersStill() {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  return window.matchMedia(reducedMotion).matches || connection?.saveData === true;
}

/** Looping homepage film. The poster is the film's first frame, so the switch from photo to video cannot be seen. */
export function HeroFilm({ locale }: { locale: Locale }) {
  const t = labels[locale];
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [scene, setScene] = useState(heroScenes[0]);
  const [started, setStarted] = useState(false);
  const [choice, setChoice] = useState<boolean | null>(null);
  const still = useSyncExternalStore(subscribeReducedMotion, prefersStill, () => false);
  const playing = choice ?? !still;

  useEffect(() => {
    const film = video.current;
    if (!film || !root.current || !playing) return;

    let onScreen = false;
    const update = () => {
      // The film waits for the page itself to finish loading, and rests while out of view.
      if (!onScreen || document.hidden || document.readyState !== "complete") return film.pause();
      film.play().catch((error: DOMException) => {
        // Autoplay can be refused, e.g. in a phone's low power mode.
        if (error.name === "NotAllowedError") setChoice(false);
      });
    };
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    observer.observe(root.current);
    window.addEventListener("load", update);
    // Browsers refuse to start the film in a background tab, so try again when the visitor opens it.
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("load", update);
      document.removeEventListener("visibilitychange", update);
      film.pause();
    };
  }, [playing]);

  const poster = { alt: heroPosterAlt[locale], sizes: "100vw" };
  const { props: tall } = getImageProps({ ...poster, src: "/images/hero-tall.webp", width: 720, height: 1280 });
  const { props: wide } = getImageProps({
    ...poster,
    src: "/images/hero-wide.webp",
    width: 1920,
    height: 1080,
    loading: "eager",
    fetchPriority: "high",
  });

  return (
    <>
      <div ref={root} className="absolute inset-0 -z-10 overflow-hidden">
        <picture>
          <source media={phone} srcSet={tall.srcSet} sizes={tall.sizes} />
          {/* eslint-disable-next-line jsx-a11y/alt-text -- getImageProps passes the alt text through */}
          <img {...wide} className="absolute inset-0 h-full w-full object-cover" />
        </picture>
        <video
          ref={video}
          className={`absolute inset-0 h-full w-full object-cover ${started ? "" : "opacity-0"}`}
          muted
          loop
          playsInline
          preload="none"
          tabIndex={-1}
          aria-hidden="true"
          onPlaying={() => setStarted(true)}
          onTimeUpdate={(event) => setScene(heroSceneAt(event.currentTarget.currentTime))}
        >
          <source media={phone} src={`${videos}/hero-tall.av1.mp4`} type='video/mp4; codecs="av01.0.05M.08"' />
          <source media={phone} src={`${videos}/hero-tall.mp4`} type="video/mp4" />
          <source src={`${videos}/hero-wide.av1.mp4`} type='video/mp4; codecs="av01.0.08M.08"' />
          <source src={`${videos}/hero-wide.mp4`} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/45 to-ink/5 md:from-ink/75 md:via-ink/35 rtl:bg-gradient-to-l" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink/80 to-transparent" />
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 pb-5">
          <p key={scene.id} className="hero-caption text-sm text-white/80">
            <strong className="font-bold text-white">{scene.name[locale]}</strong>
            <span> · {scene.place[locale]}</span>
            {scene.credit?.onScreen ? (
              <a href={scene.credit.sourceUrl} className="block whitespace-nowrap text-xs text-white/75 underline hover:text-white sm:ms-3 sm:inline">
                {t.video}: <bdi>{scene.credit.author} / {scene.credit.site}</bdi>
              </a>
            ) : null}
          </p>
          <button
            type="button"
            onClick={() => setChoice(!playing)}
            aria-label={playing ? t.pause : t.play}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/40 text-white transition hover:bg-white hover:text-ink"
          >
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor" aria-hidden="true">
              <path d={playing ? "M4 3h3v10H4zM9 3h3v10H9z" : "M5 3l8 5-8 5z"} />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}
