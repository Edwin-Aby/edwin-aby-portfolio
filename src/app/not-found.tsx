import Link from "next/link";
import { ArrowRight } from "lucide-react";
export default function NotFound() { return <section className="subpage page-wrap"><h1 className="page-title">This frame<br/><em>isn’t here.</em></h1><Link className="text-link" href="/">Return home <ArrowRight size={17} aria-hidden="true" /></Link></section>; }
