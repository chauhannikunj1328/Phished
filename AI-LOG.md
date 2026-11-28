# AI Log: Phished × Goodspeed

The rule from the brief: any tools, AI included, but the taste has to be mine. This log records every place AI was used, what I asked for, and whether the result was **kept**, **changed** or **binned**. It feeds part 7 of the Loom ("where AI did and didn't help").

**Tools used**
- **An AI coding assistant:** research, audit, writing, building in Figma through its plugin API, and the Next.js build.
- **AI image generation inside Figma:** one photo, for the "real people" art direction.
- **Automated screenshots (Figma and a headless browser):** checking the work visually at 1440, 834 and 390.

---

## 1. Setup and audit

| # | What I asked AI to do | Result | Verdict |
|---|---|---|---|
| 1 | Read the brief PDF and turn it into a task list (`TASKS.md`) and a rule book (`RULES.md`). | Clear plan with timeboxes, and a three-way check (buyer, user, category) for every decision. | **Kept.** I added the "no em dash" rule myself. |
| 2 | Create the Figma pages in order (Audit, Explorations, Style Tile, Components, Hero, Motion Notes). | Named, ordered pages. | **Kept.** I later split the Style Tile and Components into 02.a and 02.b. |
| 3 | Audit phished.io: full-page screenshots, palette from the live CSS, type, hero copy word for word. | Exact hex values with usage counts, the verbatim copy, and the finding that white on #50BCBD is 2.3:1 (fails AA). | **Kept.** This became `AUDIT.md` and the 00 Audit page. |
| 4 | Scan four leading competitors for shared clichés. | Dark bases, glowing particles, alarm red, code rain; one competitor as the light, product-led exception. | **Kept.** |
| 5 | Recommend the best colours for the brief and explain why. | Several options, including a second accent. | **Changed.** I questioned whether teal really reads as "phishing" and whether to change it, tried marigold, then decided on **teal only**. |

## 2. Explorations

| # | What I asked AI to do | Result | Verdict |
|---|---|---|---|
| 6 | Tell me whether a reference site's structure (a developer-tools product) would work for Phished. | A fair yes, with caveats. | **Kept as input.** |
| 7 | Start explorations with "that reference's structure, but warmer". | Too close to the reference's actual page. | **Binned.** I kept only the quiet background grid, which became Direction A's rails, cells and + markers. |
| 8 | Try marigold as an accent across every direction. | Marigold fought the teal and pulled toward warning signs. | **Binned.** Teal only; shape carries the meaning instead (ring = look here, fill = safe). |
| 9 | Make three new directions. | Generic, and dated next to the live market. | **Binned.** I asked for a study of modern product sites instead. |
| 10 | Rebuild directions from real modern sites, buildable in Next.js. | Four directions; I chose **A (the catch)** and **B (the platform tour)**. | **Kept A and B.** |

## 3. Design system, style tile and hero

| # | What I asked AI to do | Result | Verdict |
|---|---|---|---|
| 11 | Make everything auto layout, with every value bound to variables and styles ("attached every 0px"), plus animation. | Phished variable collections (theme light and dark, spacing, radius, stroke, layout, motion) and Web text styles; components with prototype interactions. | **Kept.** I renamed the text styles and rebuilt A's desktop box grid myself. |
| 12 | Style tile: type with the real heading, palette with roles, UI element, art direction, motif. | All five blocks, each with a one-line rationale. Art direction and motif were text-only at first. | **Changed.** I asked for them to be made visual (live crops, social cards). |
| 13 | Generate one photo of an employee for the art direction ("real people, daylight"). | One generated photo of "Marta from Finance" at a desk. | **Kept**, used small in frame, never as a stock-style hero. One generation only. |
| 14 | B Bold: the teal fade variant. | First version was too much teal. | **Changed.** I limited full teal to about 25% of the first screen. |
| 15 | Check the work against the client brief and score it. | Found the B hero had dropped the eyebrow and the three bullets, and that a proof chip claimed "ISO/IEC 27001 certified · SOC 2 audited". | **Fixed.** That claim was **invented by AI**; it is not on Phished's site. Replaced with real proof: 1.5M+ users · 7,100 organizations. |
| 16 | Split the Style Tile and Components into documented frames (header, playground, footer). | 8 Style Tile frames and 13 component frames. | **Kept.** |

## 4. The fish coach

| # | What I asked AI to do | Result | Verdict |
|---|---|---|---|
| 17 | Draw a fish in the style of my reference image (soft gradient goldfish with a glow), in brand colours, for Figma and Next.js. | An original drawing: teal gradient body, fins fading to deep teal, soft 20% glow, every colour bound to a token. | **Kept.** First draft had stiff fins; second draft rounded them. |
| 18 | Flip the fish to face the message. | Mirrored in the Figma component and in code. | **Kept.** |

## 5. Next.js build

| # | What I asked AI to do | Result | Verdict |
|---|---|---|---|
| 19 | Build the three heroes (A, B, B Bold) in Next.js. | One app, routes `/a`, `/b`, `/b-bold`, animation library driven by the motion specs, reduced-motion support. | **Changed.** The first build was approximate. |
| 20 | Make it exactly match the Figma frames. | Rebuilt from values read out of Figma (padding, type, colours, shadows) at all three breakpoints. | **Kept.** |
| 21 | Fix the heavy strokes I spotted on Hero A. | Two or three lines were stacked on the top and left edges; now one 1px line each. | **Kept.** |

## 6. File hygiene

| # | What I asked AI to do | Result | Verdict |
|---|---|---|---|
| 22 | Check every page except the hero against the brief. | Found a cover from another project on the Thumbnail page, stale prototype instructions, 123 unstyled texts, red labels on the audit. | **Kept the fixes.** The old cover moved to Archive, not deleted. |
| 23 | Write this log. | This file. | **Kept.** |

---

## Where AI helped

- **Speed on the mechanical work:** binding hundreds of values to variables, splitting frames, auditing a whole page for raw colours or missing styles, and keeping Figma and code in sync.
- **Precision:** reading exact values out of the live site and out of Figma, measuring contrast, and checking every breakpoint with screenshots.
- **A second pair of eyes against the brief:** it caught missing copy and an off-brand red on the audit.

## Where AI didn't help

- **Taste.** Its first explorations were generic, and it copied a reference site too literally. The directions only got good once I pushed back and picked.
- **Colour judgement.** It was happy to add marigold; the teal-only decision was mine.
- **Truthfulness.** It invented a certification claim (ISO 27001 · SOC 2) that a security buyer would spot instantly. Every claim now comes from Phished's own site.
- **Restraint.** B Bold's first teal field was too heavy, and the first fish was too flat to carry the human side. Both needed my eye.
- **Visual details it can't see on its own.** I spotted the doubled strokes and the fish facing away from the message; it fixed them once I pointed them out.
