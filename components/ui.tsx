"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { type ReactNode } from "react";
import Link from "next/link";

/* Motion tokens from the Figma "Phished Motion" collection. */
export const MOTION = {
  slow: 0.6,
  base: 0.4,
  fast: 0.15,
  rise: 16,
  staggerCopy: 0.06,
  staggerFeatures: 0.08,
  load: 0.1,
};

/** Rise-and-fade entrance (distance/rise, duration/slow, ease-out). Static when reduced motion is on. */
export function Rise({
  i = 0,
  y = MOTION.rise,
  stagger = MOTION.staggerCopy,
  scale = 1,
  children,
  ...rest
}: { i?: number; y?: number; stagger?: number; scale?: number; children: ReactNode } & HTMLMotionProps<"div">) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y, scale }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: MOTION.slow, ease: "easeOut", delay: MOTION.load + i * stagger }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function LogoMark() {
  return (
    <svg width="24" height="27" viewBox="0 0 23 27" fill="none" aria-hidden>
      <path d="M16.8884 1.51339C11.5136 -1.62311 4.6332 0.273317 1.47973 5.74467C0.723588 7.1062 0.244987 8.60897 0.0725504 10.1631C-0.0998862 11.7172 0.0373842 13.2908 0.476152 14.7897L4.5612 7.49582C6.71173 3.7756 11.3696 2.46225 15.0252 4.65117C18.6802 6.83946 19.9705 11.5812 17.8199 15.3014C15.67 19.0216 11.0115 20.335 7.35657 18.146C6.8551 17.8548 5.06331 20.9913 5.56478 21.2832C8.15943 22.8015 11.2403 23.2087 14.1299 22.4153C17.0195 21.6218 19.4811 19.6925 20.9734 17.0519C24.1263 11.7265 22.2631 4.72317 16.8884 1.51339Z" fill="#50BCBD" />
      <path d="M2.69807 26.5348C2.49442 26.4163 2.31595 26.2578 2.17306 26.0685C2.03017 25.8792 1.9257 25.6628 1.86575 25.432C1.8058 25.2012 1.79155 24.9605 1.82385 24.7241C1.85615 24.4876 1.93433 24.26 2.05386 24.0546L9.72123 10.5591C9.83755 10.3517 9.99325 10.1699 10.1793 10.0243C10.3653 9.87876 10.5779 9.77233 10.8048 9.71124C11.0316 9.65015 11.2681 9.63563 11.5005 9.66851C11.733 9.70139 11.9566 9.78101 12.1585 9.90275C12.3622 10.0211 12.5407 10.1796 12.6837 10.3689C12.8266 10.5582 12.9312 10.7746 12.9912 11.0054C13.0512 11.2362 13.0655 11.4769 13.0332 11.7133C13.001 11.9498 12.9228 12.1774 12.8033 12.3829L5.13534 25.8784C5.01897 26.0858 4.86322 26.2675 4.67717 26.413C4.49112 26.5585 4.27848 26.6649 4.05165 26.7259C3.82481 26.7869 3.58831 26.8014 3.35592 26.7685C3.12354 26.7355 2.89991 26.6565 2.69807 26.5348Z" fill="#0E1B3A" />
    </svg>
  );
}

/* Logo lockup: mark + PHISHED wordmark (Brand/Wordmark: Quicksand Bold 19, 100%, +12%). */
export function Logo() {
  return (
    <Link href="/" aria-label="Phished home" className="logo">
      <LogoMark />
      <span className="wordmark">PHISHED</span>
    </Link>
  );
}

/* Nav. Desktop: links + Log in + navy button. Tablet and mobile: menu icon. */
export function Nav({ variant }: { variant: "b" }) {
  return (
    <header className={`nav nav-${variant}`}>
      <Logo />
      <nav className="nav-links" aria-label="Main">
        <a href="#">Platform</a>
        <a href="#">For Partners</a>
        <a href="#">Our Customers</a>
        <a href="#">Pricing</a>
        <a href="#">About</a>
      </nav>
      <div className="nav-actions">
        <a href="#">Log in</a>
        <a href="#" className="btn btn-s btn-navy">Request a demo</a>
      </div>
      <button className="nav-menu" aria-label="Open menu">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 9h16M4 15h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      </button>
    </header>
  );
}

export function EmailCapture({ button }: { button: "teal" | "navy" }) {
  return (
    <form className="email" onSubmit={(e) => e.preventDefault()}>
      <input type="email" placeholder="Work email" aria-label="Work email" />
      <button type="submit" className={`btn btn-m ${button === "teal" ? "btn-teal" : "btn-navy"}`}>Request a demo</button>
    </form>
  );
}

/* Icon/Check: 18px circle with a 1.9px tick. "soft" = tint + deep teal; "solid" = teal + navy. */
export function CheckBadge({ tone = "soft" }: { tone?: "soft" | "solid" }) {
  return (
    <svg className="check-badge" width="18" height="18" viewBox="0 0 18 18" aria-hidden>
      <circle cx="9" cy="9" r="9" fill={tone === "soft" ? "#DDF1F0" : "#50BCBD"} />
      <path d="M5.5 9.2 7.8 11.4 12.5 6.8" fill="none" stroke={tone === "soft" ? "#1C7273" : "#0E1B3A"} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const Star = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="#1C7273" aria-hidden><path d="m12 2.5 2.9 5.9 6.6 1-4.8 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5-4.8-4.6 6.6-1z" /></svg>
);

export function ProofChips() {
  return (
    <div className="chips">
      <span className="chip">
        <span className="stars">{[0, 1, 2, 3, 4].map((k) => <Star key={k} />)}</span>
        <span className="hide-mobile">4.7/5 from 1.4M user ratings</span>
        <span className="show-mobile">4.7/5 from 1.4M ratings</span>
      </span>
      <span className="chip hide-mobile-flex"><CheckBadge />1.5M+ users · 7,100 organizations</span>
    </div>
  );
}

export const BULLETS = [
  "AI-powered, adaptive phishing simulations.",
  "Frequent, gamified sessions to train employees.",
  "A secure training environment with Zero Incident Mail™.",
];

export function Bullets() {
  return (
    <ul className="bullets">
      {BULLETS.map((b) => (
        <li key={b}><CheckBadge /><span>{b}</span></li>
      ))}
    </ul>
  );
}

/* Eyebrow breaks onto two lines on mobile, as in the mobile frames. */
export function Eyebrow({ className = "" }: { className?: string }) {
  return (
    <p className={`eyebrow ${className}`}>
      [ AUTOMATED SECURITY<br className="br-m" /> AWARENESS TRAINING ]
    </p>
  );
}

export const LEAD =
  "Phished protects businesses from data breaches by closing the backdoor to attackers exploiting human error & unreliable spam filters. It starts with:";
export const PROOF =
  "Every day, Phished trains more than 1.5 million users in 7,100 organizations worldwide, together with more than 400 partners.";
