# Landing page against the brand book

The brand book is "Caelum brand guidelines" v1.0 (December 2026, 62 pages). This doc checks www.caelum.africa against it, rule by rule, and sets out the changes to bring the two into line.

Goal: anyone who has seen a Caelum post, deck or valuation should recognise the site as the same brand, and the site should be the reference the book describes, not an exception to it.

## 1. Already matches

Checked in `src/styles.css`, `src/components/` and `public/`:

- **Logo:** the kit file, with the mark always red and the wordmark set in `currentColor`. Nav height is 34px, 30px on phones. The favicon is `caelum-mark.svg`. The footer watermark is the full logo at 12% on ink, fading down (book pages 11–20).
- **Type:** Archivo variable, headlines at regular weight, and the sizes on page 29 (104 / 56 / 24 / 16 / 12 px). There is no monospace font.
- **Colour tokens:** ink, paper, the tints, the greys and the safe green are the book's values.
- **Shapes:** corners are square. Buttons, asset choices and the safe status are pills. Buttons are sentence case with a caret, and there are no shadows.
- **Elements:** isometric blocks drawn to scale, dashed for what's taken away. The section mark has four dots. There's a dot grid behind the hero and a dot matrix on the tints. Drawings build once, monitoring loops, and reduced motion shows the final frame.
- **Voice:** sentence case, "you" for the lender, no emoji or hype, and only real oracle figures.

## 2. Where the site breaks the book

| # | Book rule | Site today | Fix |
|---|---|---|---|
| G1 | Body text needs 4.5:1 (page 25) | `--muted` #858585 is 3.7:1 on paper. It's used for running text: hero intro, Try it source line, sent message, asset table headers, platform facts | A darker grey for text, #666666: 5.7:1 on paper and at least 4.58:1 on every tint. Book page 25 is updated to match |
| G2 | Small print on ink, 4.5:1 (page 25) | Footer grey #85837b is 4.3:1 on ink | Use #a8a69e (6.8:1), the grey the book already uses on ink |
| G3 | Focus ring 3:1 (page 25) | Gold #c9a84c ring is 2.3:1 | A darker gold, #8a6f1f (4.8:1). Gold stays the focus colour only |
| G4 | A Caelum figure: plate, red point, small raised ₦ and %, drawn to scale, working line (pages 31–32) | Figures are plain text. Bars and working lines exist, but nothing has a plate or a red point | Phase 2 |
| G5 | Red is in every photograph; the site uses halftone photos of the asset (pages 40–46) | No photographs | Phase 3 |
| G6 | Star field is the one pattern that can sit behind text (page 37) | Not used | Phase 4 |
| G7 | Tokens | `--caelum-red` is not a token; the red is typed into the logo SVG. `--quiet` #8f8f8f is not in the book and not used | Add `--caelum-red`, and `--red-text` #C93434 for the rare red word (page 26). Delete `--quiet` |

## 3. Changes, in phases

Each phase is its own commit, can be checked alone and can be rolled back alone. Nothing changes the copy, the CTAs or the slab motion (`npm run check:slabs` still passes).

### Phase 1: tokens and contrast (G1, G2, G3, G7)

- `styles.css`: add `--text-soft: #666666`. All 14 places where `--muted` coloured text now use it. `--muted` stays as the book's grey token.
- Footer small print uses `--footer-soft` #a8a69e, and the focus ring uses `--gold` #8a6f1f.
- Add `--caelum-red` and `--red-text`. The form error now uses `--red-text`. Delete `--quiet`.
- Check: every text pair in the book's contrast table is measured again, and all pass.

### Phase 2: figures (G4)

One `Figure` component in `ui.tsx`, built from the book's rule:

- **Plate:** ink plate with paper figures on light grounds, paper plate with ink figures on ink. It's cut tight to the figure.
- **Point:** the full stop is red (`--caelum-red`, as a shape at display size). Archivo's full stop is square, which is the look.
- **Units:** ₦ and % at 0.42em, raised.
- **Text:** the figure is real text. Screen readers and copy-paste get "₦6,210,000".

Where it goes:

- **Worked example:** market value, lending value and credit line. The count-up animation stays, and the plate holds its width so the layout doesn't jump.
- **Try it result:** the credit line only. At 20px the lending value row is a table value, not a display figure, and a plate there read as heavy.
- **Buffer:** today's 37.9%.

Labels, table cells and running text stay plain. The book puts plates on display figures only.

### Phase 3: photographs (G5)

- The statement under the hero ("Every secured loan is a bet on one number…") moves onto a halftone photograph, a panel inside the page frame like the other panels: 400–560px tall, never edge to edge, so the dots keep their size on wide screens. That's the page's touch of brand red, in the one place the book allows red outside the logo.
  - The lead sits on paper bars and the second sentence on an ink bar, each cut to its line (book page 45). This matches the OG image and the X header.
  - Wide screens get the photo split across: red to 46.0%, sage to 62.1%, faint grey after. Phones get it split down: faint 37.9%, sage, then red (page 42).
  - The photo is Roman Kraft's apartment facade (Unsplash), the same one as the OG image. The Unsplash licence doesn't require a credit, so the credit sits in `art/photos/CREDITS.md` and not on the page.
  - The scroll-lit word effect goes: text on bars has to be solid to read.
- `scripts/halftone.py` comes into the repo from the brand kit. `npm run images` runs it on `scripts/images.json`.
  - The source is in `art/photos/`, with the credit in `art/photos/CREDITS.md`.
  - Output is lossless WebP with 16 colours, exact for ink on three flat colours: 170 KB wide (1440×560), 130 KB tall (720×900), loaded lazily.
- The Assets table stays text only. A photo strip there was tried and dropped.
- The hero keeps the slabs.

### Phase 4: star field (G6)

- The star field (`pat-a-field.svg`, barely there) goes behind the Try it and contact block, the one place the page invites the reader to act.
- The supergraphic stays out: the footer watermark already fills that role, and page 20 says it's the only faded logo.

## Status

Phases 1–3 are built. Phase 4 waits for a look at 1–3. D1 is decided (darker gold) and D2 too (slabs keep their shading).

## 4. Decisions for the owner

- **D1 focus ring:** darker gold #8a6f1f (keeps the book's colour), or ink (simplest, 16.5:1)? Recommended: darker gold.
- **D2 slab shading:** the slabs use light-and-shade gradients. The book says "no gradients, except fades to transparent", but page 52 shows the slabs as they are. Recommended: keep them, and add one line to the book making 3D shading the exception.
- **D3 photograph:** the facade matches the OG image. Any other subject from the book's set can be swapped in through `scripts/images.json`.
- **D4 order:** phases 1 and 2 are small and change the most. Phases 3 and 4 add weight to the page (about 4 × 60 KB of WebP). Ship 1–2 first and 3–4 after a look?

## 5. Book updates that follow

- Page 25 (contrast): the three failing pairs become passing, with the new values.
- Page 23 (tints): the focus ring swatch takes the new colour.
- Page 52 (site): a fresh screenshot once phases 2–4 are live.
