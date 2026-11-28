"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { CheckBadge } from "./ui";
import s from "./ProductWindow.module.css";

/* "Product window" component: Window bar (dots + Tabs) and App body (Inbox list + Reading pane).
   Mobile: tabs use short labels, the Employee moment sits above three list items. */

const TABS = [
  { id: "sim", label: "Phishing simulations", short: "Simulations" },
  { id: "academy", label: "Phished Academy", short: "Academy" },
  { id: "zim", label: "Zero Incident Mail™", short: "ZIM™" },
] as const;
type TabId = (typeof TABS)[number]["id"];

const MAIL = [
  { id: "it", name: "IT Service Desk", time: "09:04", subject: "Action required: password expires in 2 hours" },
  { id: "lh", name: "Lena Hart", time: "08:52", subject: "Q3 planning deck, final version" },
  { id: "py", name: "Payroll", time: "08:41", subject: "Your November payslip is ready" },
  { id: "tb", name: "Tom Becker", time: "Yesterday", subject: "Lunch on Thursday?" },
];

function EmployeeMoment() {
  return (
    <div className={s.moment}>
      <Image src="/marta.png" alt="Marta from Finance" width={40} height={40} className={s.photo} />
      <span className={s.momentText}>
        <strong>Marta · Finance</strong>
        <span>Spotted 3 of 3 red flags · 4-day streak</span>
      </span>
      <span className={s.points}>+10</span>
    </div>
  );
}

function Reading({ tab, reduce }: { tab: TabId; reduce: boolean }) {
  if (tab === "sim")
    return (
      <>
        <motion.div
          className={s.toast}
          role="status"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: reduce ? 0 : 0.4 }} // delay/feedback
        >
          <CheckBadge tone="solid" />
          <span>Nice catch, Marta. This was a Phished simulation: the sender domain uses rn, not m.</span>
        </motion.div>
        <p className={s.from}>IT Service Desk&nbsp;&nbsp;&lt;it-desk@rnicrosoft-support.co&gt;</p>
        <h3 className={s.subject}>Action required: your password expires in 2 hours</h3>
        <EmployeeMoment />
        <div className={s.score}>
          <span><strong>4.7/5</strong><small>Academy rating</small></span>
          <span><strong>1,5M+</strong><small>users enrolled</small></span>
        </div>
      </>
    );
  if (tab === "academy")
    return (
      <>
        <p className={`eyebrow ${s.label}`}>PHISHED ACADEMY</p>
        <h3 className={s.subject}>Level 3 · Spot the sender</h3>
        <span className={s.streak}>4-day streak</span>
        <div className={s.progress}><span style={{ width: "66.6%" }} /></div>
        <p className={s.meta}>Session 4 of 6 · 3 min</p>
      </>
    );
  return (
    <>
      <p className={`eyebrow ${s.label}`}>ZERO INCIDENT MAIL™</p>
      <h3 className={s.subject}>Link contained. No harm done.</h3>
      <p className={s.meta}>Even if someone clicks a phishing link or downloads malware, ZIM contains the threat without putting your IT infrastructure at risk.</p>
      <div className={s.toast}><CheckBadge tone="solid" /><span>Personalized training for first-time clickers, repeat offenders and people who enter data</span></div>
    </>
  );
}

/* Mobile "Moment area": one compact card per tab. */
function Moment({ tab }: { tab: TabId }) {
  if (tab === "sim") return <EmployeeMoment />;
  if (tab === "academy")
    return (
      <div className={s.moment}>
        <span className={s.momentText}><strong>Level 3 · Spot the sender</strong><span>Session 4 of 6 · 3 min</span></span>
        <span className={s.points}>4-day</span>
      </div>
    );
  return (
    <div className={s.moment}>
      <CheckBadge tone="solid" />
      <span className={s.momentText}><strong>Link contained. No harm done.</strong><span>Zero Incident Mail™</span></span>
    </div>
  );
}

export default function ProductWindow() {
  const reduce = !!useReducedMotion();
  const [tab, setTab] = useState<TabId>("sim");
  const [reported, setReported] = useState(reduce);
  const paused = useRef(false);

  useEffect(() => {
    if (reduce) return;
    const t = setTimeout(() => setReported(true), 1200); // delay/b-report
    return () => clearTimeout(t);
  }, [reduce]);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      if (paused.current || document.hidden) return;
      setTab((cur) => TABS[(TABS.findIndex((t) => t.id === cur) + 1) % TABS.length].id);
    }, 3000); // delay/tab
    return () => clearInterval(id);
  }, [reduce]);

  const fade = { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: reduce ? 0 : 0.4, ease: "easeInOut" as const } };

  return (
    <div className={s.window} onMouseEnter={() => (paused.current = true)} onMouseLeave={() => (paused.current = false)}>
      <div className={s.bar}>
        <span className={s.dots} aria-hidden><i /><i /><i /></span>
        <span className={s.spacer} />
        <div className={s.tabs} role="tablist">
          {TABS.map((t) => (
            <button key={t.id} role="tab" aria-selected={tab === t.id} className={s.tab} onClick={() => setTab(t.id)}>
              {tab === t.id && <motion.span layoutId="active-tab" className={s.pill} transition={{ duration: reduce ? 0 : 0.4, ease: "easeInOut" }} />}
              <span className={s.long}>{t.label}</span>
              <span className={s.short}>{t.short}</span>
            </button>
          ))}
        </div>
        <span className={s.spacer} />
        <span className={s.dotsBalance} aria-hidden />
      </div>
      <div className={s.body}>
        <div className={s.momentArea}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={tab} {...fade}><Moment tab={tab} /></motion.div>
          </AnimatePresence>
        </div>
        <ul className={s.list}>
          {MAIL.map((m) => (
            <motion.li
              key={m.id}
              className={s.item}
              animate={{ backgroundColor: m.id === "it" && reported ? "#DDF1F0" : "#FBFBFC" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <span className={s.top}>
                <strong>{m.name}</strong>
                {m.id === "it" && reported ? <span className={s.reported}>Reported</span> : <span className={s.time}>{m.time}</span>}
              </span>
              <span className={s.sub}>{m.subject}</span>
            </motion.li>
          ))}
        </ul>
        <div className={s.reading}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={tab} className={s.readingInner} {...fade}><Reading tab={tab} reduce={reduce} /></motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
