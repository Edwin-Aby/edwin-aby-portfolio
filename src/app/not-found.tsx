import { ArrowRight } from "lucide-react";

export const metadata = { title: "Page not found - Edwin Aby" };

export default function NotFound() {
  return (
    <main id="main" className="subpage page-wrap">
      <h1 className="page-title">This page<br /><em>isn’t here.</em></h1>
      <div className="lost-links">
        <a className="arrow-link" href="/media">Photographs and films <ArrowRight size={18} aria-hidden="true" /></a>
        <a className="arrow-link" href="/engineering">Engineering projects <ArrowRight size={18} aria-hidden="true" /></a>
      </div>
    </main>
  );
}
