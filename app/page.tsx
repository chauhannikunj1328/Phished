import Link from "next/link";
import { Logo } from "@/components/ui";

const DIRECTIONS = [
  { href: "/b-bold", tag: "[ RECOMMENDED ]", title: "B Bold · Teal fade", text: "The platform tour on a teal fade. Highest impact, product-led, human through Marta's moment." },
  { href: "/a", tag: "[ DIRECTION A ]", title: "A · The catch", text: "Cell grid and rails, three indexed features, an inbox where a phish gets reported." },
  { href: "/b", tag: "[ DIRECTION B ]", title: "B · The platform tour", text: "Light version: the product window tours Simulations, Academy and Zero Incident Mail™." },
];

export default function Home() {
  return (
    <main className="index">
      <Logo />
      <h1>Hero directions</h1>
      <p className="body-l muted">Three hero sections built from the Figma file. Each one works on mobile, tablet and desktop, and respects reduced motion.</p>
      <div className="index-grid">
        {DIRECTIONS.map((d) => (
          <Link key={d.href} href={d.href} className="index-card">
            <span className="eyebrow accent">{d.tag}</span>
            <h2>{d.title}</h2>
            <p className="body-s muted">{d.text}</p>
            <span className="body-s" style={{ fontWeight: 600 }}>Open {d.href} →</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
