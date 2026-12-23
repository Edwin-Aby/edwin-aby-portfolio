import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { work } from "@/data/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/services", "/about", "/experience", "/cv", "/contact", ...work.map((item) => `/work/${item.slug}`)];
  return pages.map((page) => ({ url: `${site.url}${page}` }));
}
