"use client";

import { Eyebrow, LEAD, PROOF, Bullets, EmailCapture, Nav, ProofChips, Rise } from "./ui";
import ProductWindow from "./ProductWindow";
import s from "./HeroB.module.css";

/* Direction B (light) and B Bold (teal fade). Same structure as the Figma frames
   "Hero B / …" and "Hero B Bold / …": Nav, Container wrap > Hero container (inset) > Hero copy + Product window. */

export default function HeroB({ bold = false }: { bold?: boolean }) {
  return (
    <div className={s.page}>
      <Nav variant="b" />
      <div className={s.wrap}>
        <main className={`${s.container} ${bold ? s.bold : s.light}`}>
          <section className={s.copy}>
            <Rise i={0}><ProofChips /></Rise>
            <Rise i={1}><Eyebrow className={bold ? "" : "accent"} /></Rise>
            <Rise i={2} className={s.h1Wrap}>
              {bold ? (
                <h1 className={`display-xxl ${s.h1}`}>
                  The only metric that<br className="br-t" /> matters<br className="br-d" /> in cybersecurity<br className="br-t" /> is a<br className="br-d" />{" "}
                  <span className="u-accent">zero-incident rate</span>
                </h1>
              ) : (
                <h1 className={`display-xl ${s.h1}`}>
                  The only metric that matters in cybersecurity is a <span className="accent">zero-incident rate</span>
                </h1>
              )}
            </Rise>
            <Rise i={3}><p className={`body-l ${bold ? "" : "muted"} ${s.lead}`}>{LEAD}</p></Rise>
            <Rise i={4} className={s.full}><Bullets /></Rise>
            <Rise i={5} className={s.full}><EmailCapture button={bold ? "navy" : "teal"} /></Rise>
            <Rise i={6}><p className="proof-line">{PROOF}</p></Rise>
          </section>
          <Rise i={0} y={48} scale={0.98} className={s.window}>
            <ProductWindow />
          </Rise>
        </main>
      </div>
    </div>
  );
}
