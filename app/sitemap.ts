import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ([["", 1], ["/drivers", 0.9], ["/vehicle-owners", 0.9], ["/investors", 0.9], ["/riders", 0.7], ["/about", 0.6], ["/faq", 0.7], ["/contact", 0.7]] as const).map(([p, priority]) => ({ url: site.url + p, priority }));
}
