import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { services } from "@/data/services";
export const metadata: Metadata = { title: "Services" };
export default function ServicesPage(){return <article className="subpage page-wrap services-page"><Reveal><h1 className="page-title">A story in<br/><em>the right frame.</em></h1><p className="page-deck">Creative services for spaces, hospitality, brands and people building something of their own.</p></Reveal><section className="services-intro"><p>Each project begins with a conversation about the subject, audience and feeling you want to leave behind.</p></section><div className="service-list">{services.map((service,index)=><Reveal key={service.number} delay={index*.035}><article className="service-row"><div className="service-main"><h2>{service.title}</h2><p>{service.description}</p></div><div className="service-audience"><p><strong>Good for</strong> {service.for}</p><Link href="/contact" aria-label={`Ask about ${service.title}`}><ArrowUpRight size={18}/></Link></div></article></Reveal>)}</div><section className="services-end"><div><h2>Let’s find<br/><em>its point of view.</em></h2></div><Link href="/contact">Tell me about it <ArrowUpRight size={16}/></Link></section></article>;}
