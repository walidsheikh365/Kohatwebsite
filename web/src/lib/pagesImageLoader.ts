// Static exports skip image optimisation, and unoptimized images don't get basePath, so add it here.
// Only used by the GitHub Pages build (see next.config.ts).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function pagesImageLoader({ src, width }: { src: string; width: number }) {
  if (!src.startsWith("/")) return src;
  // `w` lets Next pick sizes for srcset; GitHub Pages ignores the query string.
  return `${basePath}${src}?w=${width}`;
}
