import type { Metadata } from "next";
import { sketchIntro, sketchProjects } from "@/components/sketch-content";
import TorontoSignature from "@/components/TorontoSignature";
import "./study.css";

export const metadata: Metadata = { title: "Choose the handwriting — Aradhya Singh", robots: { index: false, follow: false } };

const options = [
  { id: "patrick", name: "Patrick Hand", note: "Upright and orderly", family: "Patrick Hand" },
  { id: "kalam", name: "Kalam", note: "A little more pen and personality", family: "Kalam" },
  { id: "caveat", name: "Caveat", note: "Loose and expressive", family: "Caveat" },
];

export default function SketchTypeStudy() {
  return (
    <main className="type-study">
      <header className="type-study-head">
        <a href="/?view=sketch">← Back to the portfolio</a>
        <h1>The handwriting study.</h1>
        <p>The same introduction and project notes, set in three different hands. Kalam is the selected typeface for Sketch.</p>
      </header>
      <div className="type-columns">
        {options.map(font => (
          <section className={`type-column type-${font.id}`} key={font.id} aria-labelledby={`font-${font.id}`}>
            <header className="type-column-label"><h2 id={`font-${font.id}`}>{font.name}</h2><p>{font.note}</p></header>
            <div className="type-sample">
              <div className="type-sample-intro"><h3>{sketchIntro.greeting}</h3><TorontoSignature compact /></div>
              <p className="type-sample-role">{sketchIntro.role}</p>
              <p>{sketchIntro.description}</p>
              <h4>Selected work</h4>
              {['Alder','Hushfield'].map(name => <div className="type-sample-project" key={name}><h5>{name}</h5><p>{sketchProjects[name].description}</p><span>{sketchProjects[name].kind}</span></div>)}
              <h4>Experience</h4>
              <div className="type-sample-project"><h5>Empire Life</h5><p>Software Engineer</p><p>Identity and access management.</p></div>
            </div>
            <p className="type-try">{font.id === "kalam" ? "Selected for Sketch" : "Comparison only"}</p>
          </section>
        ))}
      </div>
      <p className="type-study-foot">Each sample uses regular weight, the same text sizes, and the same column width. This page preserves the comparison as a design reference.</p>
    </main>
  );
}
