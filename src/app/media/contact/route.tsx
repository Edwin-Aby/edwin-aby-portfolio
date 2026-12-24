import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/media/reveal";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { render } from "@/media/shell";

export const dynamic = "force-static";
function InquiryForm() {
  return <form className="inquiry-form" method="dialog" data-email={site.email} data-whatsapp={site.whatsappNumber}><div className="form-intro"><p>Your message opens in your email app or WhatsApp so you can review and send it there. No details are stored on this website.</p></div><label>Name<input name="name" autoComplete="name" required maxLength={100}/></label><label>Email<input name="email" type="email" autoComplete="email" required maxLength={254}/></label><label>What are you making?<select name="projectType" defaultValue=""><option value="">Choose a service</option>{services.map(service=><option key={service.title} value={service.title}>{service.title}</option>)}</select></label><label>Tell me about the project<textarea name="message" rows={5} required minLength={10} maxLength={4000}/></label><div className="form-actions"><button type="submit" value="email">Open email draft <ArrowUpRight size={18} aria-hidden="true"/></button><button type="submit" value="whatsapp" className="is-quiet">Open in WhatsApp <ArrowUpRight size={18} aria-hidden="true"/></button></div><p className="form-status" aria-live="polite"></p><noscript><p>Scripts are off, so this form cannot open a draft. Write to <a href={`mailto:${site.email}`}>{site.email}</a>.</p></noscript></form>;
}
function ContactPage(){const whatsapp=site.whatsappNumber.replace(/\D/g,"");return <article className="subpage page-wrap contact-page"><Reveal><h1 className="page-title">What are you<br/><em>imagining?</em></h1><p className="page-deck">A place, a brand or a story in motion: tell me what you’re working on.</p></Reveal><div className="contact-layout"><Reveal><InquiryForm /></Reveal><Reveal className="contact-direct"><a href={`mailto:${site.email}`}>Email <ArrowUpRight size={15}/><small>{site.email}</small></a>{whatsapp&&<a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={15}/><small>Start a WhatsApp conversation</small></a>}<a href="/edwin-aby.vcf" download>Save my contact <ArrowDown size={15}/><small>Adds me to your phone’s contacts</small></a><div className="contact-socials">{site.socials.map(social=><a key={social.label} href={social.href} target="_blank" rel="noreferrer">{social.label}<ArrowUpRight size={14}/></a>)}</div><p>For architects, interior designers, hospitality, brands, businesses and creators.</p></Reveal></div></article>;}

export function GET() {
  return render({
    title: "Contact - Edwin Aby",
    description: "Tell Edwin Aby about a photography, film or editing project by email or WhatsApp.",
    path: "/media/contact",
    children: <ContactPage />,
  });
}
