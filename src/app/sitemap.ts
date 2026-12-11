import type { MetadataRoute } from "next";
import { seoPages } from "@/data/seo-pages";
import { siteUrl } from "@/data/site";

// Nur indexierbare Seiten. SEO-Seiten kommen dazu, sobald ihr Text steht (indexable: true).
export default function sitemap(): MetadataRoute.Sitemap {
  const fixed = ["", "/samples", "/proof-generator", "/configurator", "/about", "/blog/size-guide"];
  const seo = seoPages.filter((p) => p.indexable).map((p) => `/${p.path}`);
  return [...fixed, ...seo].map((path) => ({ url: `${siteUrl}${path}` }));
}
