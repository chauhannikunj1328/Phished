# Phished × Goodspeed: Rule Book

Check every decision against these rules. If a choice breaks one, change the choice.

## A. Rules from the brief (fixed)
1. **Timebox: a few hours.** Rough but strong beats polished but safe.
2. **Use the copy on the site, word for word.** You're judged on design, not writing.
3. **Any tools, AI included, but the taste has to be yours.**
4. **The style tile shows your own work.** No moodboard of other people's work.
5. **Evolve or replace** the existing logo, palette and type. State which one, and argue for it.
6. **Mobile first.** It must work on mobile, tablet and desktop.
7. **Animation only where it earns engagement.**
8. **Deliver within 48 hours** to all three addresses, with the link and the Loom.

## B. The main challenge (the test for every decision)
Every element has to pass all three checks:
| Check | Question |
|---|---|
| **Buyer** (security lead) | Does this look serious, credible and enterprise-safe? |
| **User** (ordinary employee) | Does this feel human, friendly and not punishing? |
| **Category** | Would this get mistaken for KnowBe4 or Proofpoint? It shouldn't be. |

Passing two out of three isn't enough.

## C. Visual don'ts (category clichés)
- No padlocks, shields, keyholes, fishing hooks, hooded hackers or skulls.
- No abstract network, node or circuit graphics, and no binary or code rain.
- Don't use a dark navy-and-neon theme by default. Dark mode is allowed only if it's argued for, not inherited.
- No alarm red as the main colour. Warnings should feel like gentle nudges, not punishment.
- No generic stock photos of people pointing at laptops.

## D. Visual do's
- Show what's **specific to Phished:** the email inbox, the moment someone spots the phish, the learning, the progress. Make the real product moment the hero, not a metaphor for security.
- Show security through **clarity and calm:** precise type, a strict grid, plenty of white space and confident colour.
- Show the human side through **warmth:** rounded details, real people or characterful illustration, and a gamified, rewarding tone.
- Each colour has **one role**, and every text colour passes WCAG AA contrast.
- Use no more than **2 typefaces**, with a clear type scale.
- A motif goes in only if it **comes from the product** (for example the email envelope, a highlight or flag, a "spot it" marker) and works at more than one scale.

## E. Layout and responsive design
- Design at 390 px first, then 1440 px. Add 834 px for tablet.
- Make the hierarchy obvious within 3 seconds: headline, then proof, then the CTA.
- Keep the primary CTA above the fold on mobile.
- Design sections, not posters. The hero has to lead naturally into a next section.

## F. Motion
- Use at most 1–2 named interactions, and each must have a reason (for example: a phishing email being flagged, a score counting up, a hover that reveals a hidden red flag).
- Write down the trigger, duration and easing for each one, plus the reduced-motion fallback.
- Motion should feel like *play*, not *threat*.

## G. Figma hygiene (they screen for this)
- Pages are named in order. Frames, layers and components are all named.
- Use auto layout everywhere. Colours and text are styles or variables, not raw values.
- A developer should be able to build it **without guessing**.

## H. Working rules
- Log every AI use in `AI-LOG.md` as you go: the tool, the prompt and whether you kept or binned the result.
- Keep the directions you rejected. They're the "what didn't work" part of the Loom.
- If a step goes 15 minutes over its timebox, cut scope and don't polish.
- Make every decision explainable in one sentence. If you can't explain it, it probably isn't a decision yet.

## I. Done check (before sending)
- [ ] The style tile has type with a real heading, a palette with roles, one UI element, art direction and a motif (or a note on why there isn't one).
- [ ] The hero has mobile and desktop frames, a tablet note and motion notes.
- [ ] It passes all three challenge checks in section B.
- [ ] It contains none of the clichés in section C.
- [ ] The copy matches the live site exactly.
- [ ] The Loom is 3–5 minutes long and covers: why this direction, what failed, and AI help (both did and didn't).
- [ ] The links open in a private window.
- [ ] The email goes to all 3 addresses before the deadline.
