"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { BULLETS, Eyebrow, LEAD, EmailCapture, FishCoach, MOTION, Nav, Rise } from "./ui";
import s from "./HeroA.module.css";

/* Direction A · "The catch". Mirrors "Hero A / …": Header, Main > Section / Hero
   (Hero / Copy with the cell grid, Hero / Features, Hero / Product with the Inbox card) and the + markers. */

const ROWS_TOP = [
  { id: "lh", initials: "LH", name: "Lena Hart", subject: "Q3 planning deck, final version", time: "09:12" },
  { id: "it", initials: "IT", name: "IT Service Desk", subject: "Action required: password expires in 2 hours", time: "09:04", phish: true },
];
const ROWS_BOTTOM = [
  { id: "py", initials: "PY", name: "Payroll", subject: "Your November payslip is ready", time: "08:41" },
  { id: "tb", initials: "TB", name: "Tom Becker", subject: "Lunch on Thursday?", time: "Yesterday" },
];

function Marker({ className }: { className: string }) {
  return (
    <svg className={`${s.marker} ${className}`} width="12" height="12" viewBox="0 0 12 12" aria-hidden>
      <path d="M6 0v12M0 6h12" stroke="#50BCBD" strokeWidth="1.2" />
    </svg>
  );
}

type Row = { id: string; initials: string; name: string; subject: string; time: string; phish?: boolean };

function InboxRow({ r, reported, reduce, topBorder }: { r: Row; reported: boolean; reduce: boolean; topBorder?: boolean }) {
  const on = !!r.phish && reported;
  return (
    <motion.div
      className={`${s.row} ${topBorder ? s.rowTop : ""}`}
      animate={{ backgroundColor: on ? "#DDF1F0" : "#FFFFFF" }}
      transition={{ duration: reduce ? 0 : 0.5, ease: "easeOut" }}
    >
      <span className={s.avatar}>{r.initials}</span>
      <span className={s.text}>
        <strong>{r.name}</strong>
        <span>{r.subject}</span>
      </span>
      {on ? (
        <motion.span className={s.spotted} initial={reduce ? false : { opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, ease: "easeOut" }}>
          Spotted<span className="hide-mobile"> · Nice catch</span>
        </motion.span>
      ) : (
        <span className={s.time}>{r.time}</span>
      )}
    </motion.div>
  );
}

function InboxCard() {
  const reduce = !!useReducedMotion();
  const [reported, setReported] = useState(reduce);
  useEffect(() => {
    if (reduce) return;
    const t = setTimeout(() => setReported(true), 1600); // delay/a-report
    return () => clearTimeout(t);
  }, [reduce]);

  return (
    <div className={s.inbox}>
      <div className={s.header}>
        <strong>Inbox</strong>
        <span className={s.report}>Report phish</span>
      </div>
      {ROWS_TOP.map((r) => <InboxRow key={r.id} r={r} reported={reported} reduce={reduce} />)}
      <div className={s.coachArea}>
        <div className={s.coach} role="status">
          <FishCoach />
          <span className={s.message}>
            <strong>Nice catch, Marta!</strong>
            <span>That was a Phished simulation. You spotted the fake sender. +10</span>
          </span>
        </div>
      </div>
      {ROWS_BOTTOM.map((r) => <InboxRow key={r.id} r={r} reported={reported} reduce={reduce} topBorder />)}
    </div>
  );
}

export default function HeroA() {
  const reduce = useReducedMotion();
  return (
    <div className={s.page}>
      <Nav variant="a" />
      <main className={s.main}>
        <div className={s.section}>
          <motion.div className={s.structure} aria-hidden initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: MOTION.slow, ease: "easeOut" }}>
            <Marker className={s.mTL} /><Marker className={s.mTR} />
          </motion.div>

          <section className={s.copy}>
            <motion.div className={s.grid} aria-hidden initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: MOTION.slow, ease: "easeOut" }} />
            <div className={s.headingGroup}>
              <Rise i={0}><Eyebrow className="accent" /></Rise>
              <Rise i={1}>
                <h1 className={`display-xl ${s.h1}`}>
                  The only metric that matters in cybersecurity is a <span className="accent">zero-incident rate</span>
                </h1>
              </Rise>
            </div>
            <Rise i={2}><p className={`body-l muted ${s.lead}`}>{LEAD}</p></Rise>
            <Rise i={3} className={s.actions}><EmailCapture button="teal" /></Rise>
          </section>

          <section className={s.features} aria-label="It starts with">
            {BULLETS.map((b, i) => (
              <Rise key={b} i={i} y={0} stagger={MOTION.staggerFeatures} className={s.feature}>
                <span className={`eyebrow accent`}>[0{i + 1}]</span>
                <span className={s.featureLabel}>{b}</span>
                <Marker className={s.cTL} /><Marker className={s.cTR} /><Marker className={s.cBL} /><Marker className={s.cBR} />
              </Rise>
            ))}
          </section>

          <section className={s.product}>
            <Rise i={0} y={48} className={s.inboxWrap}><InboxCard /></Rise>
          </section>
        </div>
      </main>
    </div>
  );
}
