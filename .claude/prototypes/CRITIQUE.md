# Visual Critic — round 0 (prototype comparison)

Winner: **Variant A (Editorial)** as the base, with B's pastel tinted panels, proof block and project
visuals, and C's pipeline demo and "Fit" section merged in.

## Scores

| | Visual hierarchy | Spacing rhythm | Mobile | Originality | Overall |
|---|---|---|---|---|---|
| A Editorial | 8 | 6 | 7 | 7 | 7.5 |
| B Bento | 7 | 7 | 6 | 6 | 7 |
| C Product-led dark | 6 | 6 | 6 | 8 | 6.5 |

Mobile page lengths were all too long (A ≈ 8100, B ≈ 8770, C ≈ 9330 CSS px).

## Defects in the winner (A) that the production build must fix

Desktop
- Hero: row under the H1 splits into a small FOCUS/RECENT block and a paragraph far to the right with
  a dead band between them; FOCUS/RECENT repeats the paragraph.
- Proof band: five items in two columns orphan "Fremd Hacks"; the "3×" floats beside ~300px of nothing.
- 210px label gutter stays empty for the full height of every section.
- NeuroHero body capped at ~600px with a ~130px gap before the meta column.
- Worldview / Sleep Phenomics have no visuals; their ROLE/STACK rules are misaligned with each other.
- "How I judge a model" lists three metric names with nothing beside them — reads unfinished.
- Fremd Hacks block leaves a ~130px void; Principles and skills hang under "Leading" unlabeled.
- Contact band ~650px tall for two buttons, left half empty.
- Accent is a saturated indigo on hard square buttons — not pastel.
- Grey mono micro-labels look ~11px and borderline contrast.

Mobile
- Meta block wraps to four mono lines before the headline.
- Fig. 1 caption + legend wraps to four lines.
- Pipeline chips wrap with an orphaned arrow starting the second line.
- Proof list is five full-width rows (~600px) before any work appears.
- "Also" is three full paragraphs; Principles is three tall rows for one sentence each.
- Footer links wrap to two ragged rows.

## Merge list

From B
1. Hero proof block (3× card + 2×2 grid) → right column of the hero at ≥1024px, replacing A's separate
   proof band. One pale lavender panel (10px radius, no border), "3×" in the serif, four proofs beneath
   as a hairline-ruled 2×2 with top-aligned text. Fremd Hacks as a full-width fifth row or moved to
   Leading — no orphan.
2. Pastel tints by project, on the three featured projects only: NeuroHero lavender, Worldview mint,
   Sleep sky. Tint only the visual panel, not the whole block. Peach for one thing only.
3. Project mini-visuals inside those panels: dual EEG/ECG trace, Worldview feature checklist (Posts,
   Comments, Likes, Moderation, Reporting, Account deletion), annotated-segment sleep trace. No
   skeleton-bar fake screenshot.
4. "How the models are judged" with a one-line definition per metric replaces A's bare labels.
5. Right-aligned section links ("All projects →", "Full timeline →") on the heading baseline (desktop),
   under the heading (mobile).
6. Ink-black primary button, 6–8px radius. Indigo then only in links and italic emphasis.
Do not bring: B's lens bar, dark contact slab, pill-chip skill clouds, card-per-fact leadership grid.

From C
1. Interactive NeuroHero pipeline demo → inside the NeuroHero project block (not the hero), replacing
   A's static chip row. Light restyle: lavender-tinted panel, white plot area, hairline grid, indigo
   trace, mono stage labels. Keep EEG/ECG toggle and five stages; ONE disclaimer only ("Illustrative,
   synthetic data. Research prototype, not a clinical tool."). Desktop: ~560×360 panel on the right,
   ROLE/STACK/EVALUATED/STATUS as a four-column row beneath. Mobile: full width, plot ~180px, a
   "2 / 5 Clean" stepper with 44px prev/next on the caption line, total ≤ 420 CSS px. Lazy-load; static
   final frame under reduced motion.
2. "Two ways to read this page" → new section right after Selected work. Two columns split by a
   vertical hairline, serif italic heads ("If you are hiring an engineer" / "If you are backing a
   builder"), three bold-lead bullets each, no boxes; sky marker for hiring, peach for backing.
   Mobile: two-tab segmented control showing one list at a time.
3. Compact 2×3 proof grid on mobile (<640px) instead of five full-width rows.
4. Status badges ("Research prototype", "Published on iOS", "2 published abstracts") as one mono
   outlined badge on each project's eyebrow line; add "Evidence" to the meta rows.
5. Publication host links as named buttons (IEEE Xplore, ScienceDirect, Oxford Academic), right-aligned
   on desktop in A's [1][2][3] list.
6. "Awards and timeline → Open accomplishments" as the last row of the leadership table.
7. Third contact action ("Ask the AI guide first") in the lavender contact band.

Cut / shorten from A
- Remove the 210px label gutter: section label goes above the heading; content uses the full container.
- Delete FOCUS/RECENT. Fold the proof band into the hero.
- "Also": two rows, one line each. "This website" becomes a footer line or a single row.
- Principles: one three-column row (desktop), three single lines (mobile).
- Skills table gets its own small "Toolkit" label.
- Section padding ~200px → 112–128px desktop. Contact band → ~360px, headline left, actions right.
- Mobile meta → one line ("CS · UIUC · Class of 2028"). Fig. 1 caption ≤ 2 lines on mobile, no legend.

## Build critique, in priority order

1. Tokens first, both themes. Light: ground #F4F1EA, ink #1A1A22, muted no lighter than ~#5A5A66,
   hairline 12% ink. Pastel surfaces: lavender #E8E6F5, mint #DFEEE3, sky #DFECF5, peach #FBE7DB.
   One accent, indigo ~#4A3BD6, for links and italic emphasis only. Radius 10px panels, 6–8px buttons.
   No shadows.
2. Section order: Nav · Hero (H1, one paragraph, two CTAs; proof block right) · full-width EEG "Fig. 1"
   strip · 01 Selected work (NeuroHero with demo; Worldview + Sleep two-up with tinted visuals; two-row
   "Also") · 02 Fit · 03 In print (three publications + metrics panel) · 04 Leading (Fremd Hacks +
   table + accomplishments link) · Toolkit (skills table + one-row principles) · Contact band · Footer.
3. Hero. Desktop 12-col: H1 + text on cols 1–7, proof block cols 9–12. H1 clamp(40px, 6vw, 84px),
   line-height 1.02, indigo italic on "research into shipped products." CTAs directly under the
   paragraph. Everything through CTAs and proof block fits in 900px. Mobile: H1 40px, paragraph ≤ 4
   lines, CTAs side by side at 48px above the 812px fold, then 2×3 proof grid, then the strip.
4. Type and contrast floor. Body 17px/1.6. Mono labels ≥ 12px, 0.08em tracking, ≥ 4.5:1 in both
   themes. Section H2 52–56px desktop / 32px mobile. Project titles 44 / 36 / 22px.
5. Spacing scale. Sections 120px desktop / 64px mobile; blocks 48 / 32. Container max 1200px. Gutters
   20px mobile, 40px tablet, 104px at 1440. Never equal-height-stretch a text block beside a taller
   one; top-align.
6. Featured projects. NeuroHero full width: text left 6 cols, demo right 6, meta row beneath, status
   badge on the eyebrow line. Worldview + Sleep two-up with a vertical hairline; each a tinted visual
   panel of fixed 200px height above identical ROLE/STACK rows. Mobile: single column, visual first at
   160px, meta as two-column label/value rows (label column 88px).
7. Mobile length budget ≤ 6500 CSS px on the homepage.
8. No wrap defects: no line starting with an arrow; mono captions ≤ 2 lines; footer links in an
   aligned grid on mobile; badges placed consistently.
9. Dark mode: invert A, do not adopt C wholesale. Ground #14151C, ink #ECEBE6, muted ~#A6A8B4,
   hairlines white 10%. Pastel surfaces = same hues at 12–16% alpha over the ground with a 1px border
   of the hue at 25%. Accent flips to pastel lavender ~#B9B3F5. Primary button lavender fill with ink
   text; secondary 1px outline. Contact band solid lavender with ink text in both themes. Step the
   serif H1 up slightly on dark. EEG strip: sky trace, burst windows lavender at 18% alpha.
10. Motion and accessibility. EEG strip draws once on load (≤ 800ms), static under reduced motion.
    Demo keyboard operable (tablist, arrow keys, Run button) with a text caption per stage. 2px focus
    rings in the accent. Tap targets ≥ 44px.
11. Copy: first person throughout. One disclaimer per illustrative graphic. Concept work (Student Job
    Search) stays in "Also" with "Concept, not shipped" and never gets a tinted card.
