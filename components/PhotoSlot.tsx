import { homePhoto } from "@/content/site";

/** Renders nothing until a real Excel57 photo is set in content/site.ts. */
export function PhotoSlot() {
  if (!homePhoto) return null;
  const p = homePhoto as { src: string; alt: string; width: number; height: number };
  return <figure className="wrap photo"><img src={p.src} alt={p.alt} width={p.width} height={p.height} loading="lazy" /></figure>;
}
