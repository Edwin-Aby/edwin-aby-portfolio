import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { work } from "@/data/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/media", "/engineering", "/engineering/cv", ...projects.map((project) => `/engineering/${project.slug}`), "/media/work", "/media/services", "/media/about", "/media/experience", "/media/cv", "/media/contact", ...work.map((item) => `/media/work/${item.slug}`)];
  return pages.map((page) => ({ url: `${site.url}${page}` }));
}
