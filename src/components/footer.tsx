"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";

export function Footer() {
  const pathname = usePathname();
  const showInvitation = !["/", "/contact", "/services"].includes(pathname);
  const showContactLinks = pathname !== "/contact";

  return (
    <footer className="site-footer">
      <div className={`footer-main${showInvitation ? "" : " footer-main-quiet"}`}>
        <div>
          {showInvitation ? (
            <>
              <Link className="footer-cta" href="/contact">
                Have a story<br /><i>in mind?</i><ArrowUpRight aria-hidden="true" />
              </Link>
            </>
          ) : (
            <>
              <p className="footer-imprint">Frames.<br /><i>Feelings. Stories.</i></p>
            </>
          )}
        </div>
        {showContactLinks && (
          <div className="footer-aside">
            <a href={`mailto:${site.email}`}>{site.email} <ArrowUpRight size={16} aria-hidden="true" /></a>
            {site.whatsappNumber && (
              <a href={`https://wa.me/${site.whatsappNumber.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">
                WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
            <div className="social-row">
              {site.socials.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                  {social.label} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Edwin Aby</span>
        <Link href="#top">Back to top <ArrowUp size={16} aria-hidden="true" /></Link>
      </div>
    </footer>
  );
}
