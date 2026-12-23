import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { MediaSlot } from "@/components/media-slot";
import { education, languages, skills } from "@/data/experience";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "About" };

const observations = [
  "The geometry of a built space",
  "The feeling carried by natural light",
  "Small human details within a larger scene",
  "The rhythm that makes a film feel lived-in",
];

const skillGroups = [
  { title: "Image-making", items: skills.creative },
  { title: "Technical practice", items: skills.technical },
  { title: "Tools", items: skills.tools },
  { title: "Working with people & ideas", items: skills.professional },
  { title: "Outside the frame", items: skills.interests },
];

export default function AboutPage() {
  return (
    <article className="about-page">
      <section className="about-hero page-wrap">
        <Reveal>
          <h1 className="page-title">A way of<br /><em>seeing.</em></h1>
          <p className="page-deck">I am Edwin Aby, a photographer, videographer and editor. I study Computer Science and Business Systems at RSET.</p>
        </Reveal>
        <Reveal className="about-portrait" kind="image">
          <MediaSlot label="ADD A PERSONAL PORTRAIT" image={site.profilePortrait} alt="Portrait of Edwin Aby" className="portrait-slot" />
        </Reveal>
      </section>

      <section className="about-point-of-view page-wrap">
        <Reveal>
          <h2>A frame should<br />hold more than <em>what’s there.</em></h2>
        </Reveal>
        <Reveal className="about-point-copy">
          <p>At RSET, I study Computer Science and Business Systems. Outside class, I work with photography, video and editing.</p>
          <p>I am drawn to architecture and interiors, and to the way material, light and use shape a space. Photography asks me to slow down. Video gives a scene duration and sound. Editing helps me choose which details belong together.</p>
          <p>My creative and technical interests meet in how I solve problems: look closely, understand the parts, then decide what matters. Media teams and Model United Nations have given me ways to work with people and ideas.</p>
          <Link href="/work" className="text-link">See the work <ArrowUpRight size={15} /></Link>
        </Reveal>
      </section>

      <section className="about-observations">
        <div className="page-wrap">
          <Reveal><h2>Details that make<br />a place <em>feel specific.</em></h2></Reveal>
          <div className="observation-list">{observations.map((item, index) => (
            <Reveal key={item} delay={index * 0.05}><div className="observation-row"><p>{item}</p></div></Reveal>
          ))}</div>
        </div>
      </section>

      <section className="about-bridge page-wrap">
        <Reveal>
          <h2>Feeling has<br />a <em>structure.</em></h2>
          <p>Computer Science and Business Systems gives my creative work another lens: curiosity about tools and systems, and a habit of asking how an idea becomes real. The image and its story still lead.</p>
        </Reveal>
        <Reveal className="about-study">
          <strong>{education.qualification}</strong>
          <span>{education.institution}</span>
          <span>{education.status}</span>
          <div className="study-skills">{skills.technical.slice(1).map((skill) => <span key={skill}>{skill}</span>)}</div>
        </Reveal>
      </section>

      <section className="about-skills page-wrap">
        <Reveal className="about-skills-heading"><h2>Things I work<br /><em>with.</em></h2><p>Skills and interests gathered across image-making, study and collaborative work.</p></Reveal>
        <div className="about-skill-groups">{skillGroups.map((group, index) => (
          <Reveal className="about-skill-group" key={group.title} delay={index * 0.04}>
            <h3 className="skill-label">{group.title}</h3>
            <div className="skill-tags">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div>
          </Reveal>
        ))}
          <Reveal className="about-skill-group about-languages">
            <h3 className="skill-label">Languages</h3>
            <ul>{languages.map((language) => <li key={language.name}><strong>{language.name}</strong><span>{language.proficiency}</span></li>)}</ul>
          </Reveal>
        </div>
      </section>

      <section className="about-practice-links page-wrap"><Link href="/work?filter=films">Teasers and short films <ArrowUpRight size={15} /></Link><Link href="/services">Ways to work together <ArrowUpRight size={15} /></Link><Link href="/experience">Experience <ArrowUpRight size={15} /></Link></section>
    </article>
  );
}

