# Phished Audit (phished.io, 28 Nov 2026)

Figma copy: page **🔍 00 Audit**.

## Brand as-is
- **Logo:** a teal (#46C1BE) ring-and-stroke "P" mark with a white PHISHED wordmark in caps. It's distinctive. **Keep it.**
- **Type:** Quicksand only, in weights 300–700.
  - H1: 48/60 Bold on desktop, 36 on mobile.
  - Eyebrow: 20 Bold, all caps.
  - Body: 20 Bold.
  - CTA: 15 Bold in a pill button.
- **Palette** (from the live CSS):

| Token | Hex | Used for |
|---|---|---|
| Navy 900 | #08142E | deepest background |
| Navy 700 | #142447 | middle of the hero gradient |
| Navy 600 | #1F3460 | top of the gradient, cards |
| Teal | #50BCBD | accent words, every CTA, icons (299 uses) |
| Ice | #EDF2FB | body text on dark (242 uses) |
| Slate | #A5AEBF | muted text |
| Grey | #706F6F | text on light backgrounds |
| (Coral/red) | not measured | quote marks, link arrows |

## Hero copy (word for word)
- **Eyebrow:** AUTOMATED SECURITY AWARENESS TRAINING
- **H1:** The only metric that matters in cybersecurity is a zero-incident rate. The accent colour is on "zero-incident rate".
- **Body:** Phished protects businesses from data breaches by closing the backdoor to attackers exploiting human error & unreliable spam filters. It starts with:
  - AI-powered, adaptive phishing simulations.
  - Frequent, gamified sessions to train employees.
  - A secure training environment with Zero Incident Mail™.
- **CTA:** Request a demo
- **Proof band:** Every day, Phished trains more than 1.5 million users in 7,100 organizations worldwide, together with more than 400 partners.
- **Other proof on the page:** 1,5M+ users · 98% CS satisfaction · 4.7/5 from 1.4M user ratings

## What's working
1. The copy already has a human tone: "Happy users make happy admins" and a "philosophy of positive reinforcement". The visuals don't carry that tone yet.
2. The proof is strong and specific (1.5M users, 4.7/5 rating) but sits below the hero, where it's easy to miss.
3. The mark is ownable.

## What isn't working
4. **It looks like the rest of the category.** A navy gradient, a teal accent word and a centred text-only hero make it hard to tell apart from KnowBe4 or Hoxhunt at a glance.
5. **The hero has no visual.** There's no product, no people and no email. Nothing shows what Phished actually does.
6. **The hierarchy is flat.** The eyebrow, body and bullets are all about 20px Bold.
7. **It uses one typeface for everything.** Quicksand is warm, but it looks soft at heavy weights, which undercuts the enterprise-safe look the buyer needs.
8. **Teal has no rules.** The same flat teal with white text is used on accent words, every CTA and icons. White on #50BCBD is about **2.3:1 contrast, so the main CTA fails WCAG AA.**
9. **Mobile:** the H1 wraps to 6 lines, the header CTA is hidden, and the hero CTA sits about 892px down on an 812px screen. **There's no CTA above the fold.**
10. A coral/red second accent is used for quote marks and link arrows. It has no clear role, and it's close to an alarm red.

## Found in the full-page captures
- **Shield graphic:** the Zero Incident Mail section uses a big shield with a chain-link icon, which is exactly the category cliché.
- **Fish mascot:** a friendly teal fish character appears further down the page (in "Leave the heavy lifting" and on the jobs section, fishing from a boat). That's a warm, ownable asset that could carry the human side, rather than inventing new warmth.
- **Coral/red** is also used for the stat badges (15%, 30%) in "keeps falling short", which reinforces the alarm feel.
- On desktop, one section near the footer captured as an empty dark band. It's probably an embed or animation that didn't render headless; check it on the live site.

## Competitors
- **KnowBe4:** dark teal-navy with a glowing particle swirl around a face silhouette.
- **Hoxhunt:** near-black purple with a glowing globe and floating avatars.
- **Cofense:** dark, with red code and network streaks.
- **SoSafe:** the exception. It has a light base and uses real product UI (a dashboard) as the hero. That's the nearest direction to where Phished could go, so Phished would need to set itself apart with warmth and the moment of spotting an email, not with a dashboard.

## Decision: EVOLVE
- **Keep** the mark, and keep teal as the only accent colour, with rules: navy text on teal fills, deep teal for text, filled teal for safe/act and an outlined teal ring for "look here".
- **Replace** Quicksand as the only typeface. Pair a sharper display face with a warm text face.
- **Replace** the default dark navy. Move to a light, warm base, use navy as the ink colour, and keep one deliberate dark moment.
- **Hero idea to explore:** show the product moment (an inbox with a phish being flagged) and bring the proof numbers up into the hero.

## Recommended colours (decision: teal only)
Warm paper, navy ink and one colour: Phished teal. The board is in Figma under 00 Audit / Recommended colours.

| Colour | Hex | Job | Contrast |
|---|---|---|---|
| Paper | #F7F4EE | page background | ink on it 15.5:1 |
| Surface | #FFFFFF | cards, inbox, email panels | ink on it 17.0:1 |
| Ink (Phished navy) | #0E1B3A | headlines, body, dark buttons | on paper 15.5:1 |
| Muted ink | #5A6378 | secondary text | on paper 5.5:1 |
| Phished teal | #50BCBD | CTA fill (navy text), logo, spot-it rings, ticks | ink on it 7.5:1 |
| Deep teal | #1C7273 | accent words, links, labels, rings on small UI | on paper 5.2:1, on tint 4.8:1 |
| Teal tint | #DDF1F0 | flagged row, success chips, highlight cells | deep teal on it 4.8:1 |
| Grid line | #E4DDCF | rails and dividers | decorative |
| Night navy | #08142E | one deliberate dark section only | paper on it 16.6:1 |

Rough proportion: paper 56%, surface 16%, ink 18%, teal 8%, night navy 2%.

**Why teal only**
- **Recognition:** the logo, the fish mascot and the product already speak teal, so using one colour everywhere makes Phished instantly ownable.
- **Serious for the buyer:** navy ink plus a single accent looks controlled and premium.
- **Human for employees:** the warmth comes from the paper, the handwriting and real people. Teal is calm and positive, and there's no red or warning colour.
- **Not like the category:** the difference comes from the light, warm base and the product-led layout. KnowBe4 also uses teal, but on dark navy with glowing particles, so the light base is essential.
- **Accessible:** every text pairing passes AA, and the main CTA goes from 2.3:1 to 7.5:1.

**Trade-off and how we handle it**
Without a second colour, we lose the amber "check this" cue people know from mail apps. Teal has to mean both "look here" and "you're safe", so the shape carries the difference instead of the colour:
- An **outlined teal ring with a handwritten note** means look here.
- **Filled teal, a tick or "Nice catch"** means you're safe.

**Avoid**
- Any second accent colour (yellow, orange, purple).
- Red or coral anywhere.
- White text on teal.
- Phished teal as small text on paper (2.1:1). Use deep teal instead.
- Dark navy gradients as the default.
- Neon or glow effects.
