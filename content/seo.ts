import type { Metadata } from "next";
import { previewBase, site } from "./site";

const shareImage = previewBase ? `https://uglydev-k2.github.io${previewBase}/og.png` : "/og.png";

export function pageMeta(path: string, title: string, description: string): Metadata {
  const url = path === "/" ? site.url + "/" : site.url + path;
  const images = [{ url: shareImage, width: 1200, height: 630, alt: "Excel57. Pick your route: drive, manage my car, invest or get a ride." }];
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "Excel57", locale: "en_GH", type: "website", images },
    twitter: { card: "summary_large_image", title, description, images: [shareImage] },
  };
}

const business = {
  "@type": "LocalBusiness", "@id": site.url + "/#business", name: "Excel57 Limited", url: site.url,
  email: site.email, telephone: "+233555295062", logo: site.url + "/excel57-logo.png",
  address: { "@type": "PostalAddress", streetAddress: "1st Floor, Manna Plaza Building, Opposite Winners Chapel International, Spintex", addressLocality: "Accra", addressCountry: "GH" },
  areaServed: ["Accra", "Kumasi"], sameAs: [site.facebook, site.instagram],
};
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [business, { "@type": "WebSite", "@id": site.url + "/#website", url: site.url + "/", name: "Excel57", description: "A Ghanaian Yango mobility partner for drivers, riders, vehicle owners and managed vehicle investors.", publisher: { "@id": site.url + "/#business" }, inLanguage: "en-GH" }],
};
export function pageGraph(path: string, name: string, description: string, service?: string) {
  const url = site.url + path;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": url + "#webpage", url, name, description, isPartOf: { "@id": site.url + "/#website" }, inLanguage: "en-GH" },
      ...(service ? [{ "@type": "Service", "@id": url + "#service", name, description, url, provider: { "@id": site.url + "/#business" }, areaServed: ["Accra", "Kumasi"].map((c) => ({ "@type": "City", name: c })), audience: { "@type": "Audience", audienceType: service } }] : []),
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: site.url + "/" }, { "@type": "ListItem", position: 2, name, item: url }] },
    ],
  };
}
