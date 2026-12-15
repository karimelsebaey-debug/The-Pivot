# DESIGN.md — The Pivot

Source of truth for how thepivot.online looks, moves and reads. Derived from
"The Pivot Digital Design Engineering System 2027" (Dec 2026) and Kimo's
feedback on earlier versions. Any agent or designer touching the site reads
this first. When this file and a component disagree, fix the component.

## 1. The idea in one sentence

**Say plainly what we make, then let the work run full size.**

The old homepage was a scroll trick (dawn to night, a line per scene) with no
hook and no "who we are". The new one opens with a plain statement beside
slow vertical columns of real work, then lets each piece fill the screen.

- Direction: Cinematic Editorial (main) + Swiss grid (support).
- Reference for commercial structure only, never for look: Superside.
- The memorable thing is the hero loop and the full-bleed work scenes.
  Everything around them stays quiet.

## 2. Content rules (hard)

1. **No woman without hijab, anywhere.** Images, videos, posters, thumbnails,
   hover previews. Such assets are removed entirely, not edited or cropped.
   Check every frame of a video, not only its poster.
2. **Never invent** testimonials, clients, logos, numbers, awards or prices.
   Missing content gets a visible placeholder (see 8.4) until Kimo supplies it.
3. Concept projects are labelled "Concept project". Real client work replaces
   them and always comes first.
4. Comments on motion pieces sit next to the piece they are about, quoted
   exactly, with name/handle and where they were posted.
5. Site copy is English. Arabic version follows section 6 when it ships.

## 3. Colour

| Token | Hex | Use |
|---|---|---|
| `--pine` | `#0A211F` | Dominant ground (hero, work, process, contact, footer) |
| `--pine-2` | `#102C29` | Raised band on pine (motion + comments scene, viewer) |
| `--paper` | `#F2F4E7` | Light ground (services, testimonials, pricing); text on pine |
| `--gold` | `#EAB840` | Primary buttons, focus ring, placeholder tags, small marks on pine |
| `--beige` | `#A8885A` | Secondary label text **on pine only** |
| `--beige-ink` | `#7A6038` | The beige role on paper |
| `--mist` | `#B9C2B8` | Secondary body text on pine |
| `--soft` | `#3B504B` | Secondary body text on paper |

Measured contrast (WCAG): paper on pine 15.1, gold on pine 9.1, mist on pine
9.2, beige on pine 5.1, soft on paper 7.8, beige-ink on paper 5.3.
**Gold is never text on paper (1.65:1). Beige is never text on paper (2.98:1).**
Inactive service headings on paper use pine at 56% opacity (above 3:1, large text).

Bands alternate pine and paper in full-width fields. No gradients as
decoration; the only gradients are scrims under text on video.

## 4. Type

| Role | Face | Spec |
|---|---|---|
| Headlines, UI, body | Inter Tight | H1 and H2 400 (regular), H3 600, tracking −0.035em, line-height 0.98–1.05; body 400, 17px, 1.55 |
| The phrase that matters (site-wide, Kimo 2026-12-15, after Superside) | Instrument Serif italic | In every H1–H3, the one key phrase (2–4 words) goes in `<em>` and is set in Instrument Serif italic at 1.08em, same colour, nothing else changes. One phrase per heading, never a single decorative word. Enforced in globals.css for all pages. Home: We make *ads, motion graphics* and websites / One team for *the whole campaign.* / *Selected* work / In our *clients’ words* / From idea to delivery *in four steps* / *Clear prices* before we start / Tell us *what you’re making.* |
| Voices and work | Instrument Serif | Project names in scenes, tile titles. Arabic testimonials and comments use IBM Plex Sans Arabic 500 (their original language), with an English translation under each. Prices are grotesk (Superside style), never serif |
| Labels | Inter Tight 500 | 14px mobile / 15px desktop, uppercase, 0.15em, solid colour, no dots, no pills, 16–32px gap to what follows |

The split is the system: **grotesk says what we do, serif carries other
people's words and the work's names.** Do not put serif in UI or grotesk in quotes.

Scale (desktop / mobile): H1 92 / 40–64 (fluid), H2 76 / 36, scene title 132 / 52,
H3 54 / 30, body 17–20 / 17, caption 15 / 14. Nothing below 13px. Measure under
75 characters for Latin body text.

Labels are used only where they carry information (service type on a tile,
kind of project in a scene, the tagline). Never as an eyebrow above every
section heading. DM Mono is retired.

## 5. Layout

- Content max 1360px, side gutter `max(20px, 4.5vw)`.
- 12-column grid on desktop, 4 on mobile. Section heads are 7/5 (heading left,
  lede right, bottom-aligned). Hero is 5/7 (copy left, loop right).
- Spacing steps: 4/8/12/16/24/32/48/64/96/128. Section padding
  `clamp(80px, 10vw, 150px)`.
- Vary density on purpose: full-bleed film, split media + comments, an
  offset pair of tall videos, a ruled list. Never the same card grid twice.
- Radius: media 12–16px, buttons fully round, full-bleed bands 0.
- Mobile is recomposed, not shrunk: the hero loop goes on top (2 columns,
  58svh) with the statement under it; full-bleed films become 16:9 with text
  below; services show the sample inline under the open row.

## 6. Arabic / RTL (when the Arabic site ships)

- Fonts: IBM Plex Sans Arabic for UI and body, Alexandria for display. Test
  real headlines, numbers and mixed Arabic/English first.
- No letter-spacing on Arabic, ever. No uppercase rules apply. Line-height
  about 0.15 higher than the Latin equivalent.
- `dir="rtl"` on `<html>`, `dir="auto"` / `<bdi>` for mixed strings, CSS logical
  properties only (`margin-inline-start`, `padding-inline`, `inset-inline`).
- Mirror layout and arrows; never mirror video or logos.
- Never split Arabic words into letters for animation.

## 7. Motion

One orchestrated moment: the hero loop. Everything else moves only when the
visitor acts.

| Motion | Spec |
|---|---|
| Hero columns | CSS translateY loop, 64–78s per cycle, alternate directions; pause on hover, focus and when off screen |
| Video | Loads and plays only while on screen (IntersectionObserver); poster first |
| Hover | 150–250ms; tile media scale 1.03 over 600ms |
| Service row open | 450ms, `cubic-bezier(0.22, 1, 0.36, 1)` |
| Viewer open | native `<dialog>`, focus returns to the opener |
| Page transition | 300–700ms curtain, never blocks navigation |

No fade-in-on-scroll for content. Content is visible at load. No scroll
hijacking. `prefers-reduced-motion`: columns stop, videos show posters, all
transitions off; nothing is lost.

## 8. Components

1. **Hero** — H1 states the offer, lede says who it is for and what is
   included, one gold "Request a quote" + text link "See the work", tagline as
   a label. Loop tiles are buttons that open the viewer; caption = service
   label over serif title.
2. **Services index** — ruled list of five services. One open at a time:
   description + deliverables expand, a sticky 4:5 preview plays that
   service's sample (inline thumbnail on mobile). No icon-in-a-square.
3. **Work scenes** — full-bleed film with serif title and "Watch the film";
   split scene (video + comments); offset pair of tall videos on paper.
4. **Placeholder** — dashed gold outline, faint diagonal hatch, gold tag
   "Needs content: …" that says exactly what to supply. Shipping with a
   placeholder visible is a release blocker.
5. **Testimonials** — native horizontal scroll-snap, one large serif quote per
   slide, name + role + optional photo, prev/next buttons and arrow keys.
6. **Pricing** (Superside layout, Kimo 2026-12-12) — per tab: three package
   cards plus a fourth beige "Whole campaign" card. Cards: 28px radius, light
   #FAFBF4, the most complete one on pine with a gold "Most complete" pill and
   gold CTA, the custom one on beige #E9DFCB. Inside: big grotesk title
   (~46px, weight 400), one-line subtitle (~21px), "From $X /mo" with a 58px
   grotesk price, "Before the offer $Y" struck, ✓ checklist that starts with
   "Everything in <previous>", full-width 60px pill CTA at the bottom.
   Prices come from Kimo's final 2026 list (The-Pivot-Prices-2026-Final.md,
   13 Dec 2026): final starting prices, no struck prices, no offer line.
   (Earlier rule, still true: never show a discount as numbers.)
   Discounts never appear as numbers on the site; a time-limited offer is one
   quiet line under the heading that sends people to WhatsApp, removed when
   the offer ends. One "Most requested" pill per tab at most. Rows
   align across cards with subgrid on desktop. Homepage shows packages with From prices only (Kimo chose 2026-12-12):
   the Ads tab is UGC / Motion graphics / Premium (dark) / Whole campaign.
   The full ads table and the other-services list live on a separate
   Pricing page, linked by "See every price". The contact form asks the
   budget as chips: Under $100, $100 to $300, $300 to $1,000, Over $1,000,
   Not sure yet.
7. **Contact** — name, email or WhatsApp, service chips, free text. Errors
   say what to add; success says what happens next.

## 9. Anti-AI checklist (run on screenshots, not code)

Reject the page if any of these appear without a reason written here:
purple/blue gradients; identical rounded cards in every section; icon in a
coloured square per service; centred hero with two buttons; bento grids;
floating shapes; glow; stock people in offices; "innovative solutions"-type
claims; fake testimonials, stats or logos; fade-in on every element; one
radius everywhere; same section layout repeated; default shadcn look;
decorative pills; tracked-caps eyebrow over every heading; middle-dot meta
strings; "→" appended to every link; one coloured word in a headline.

Ask: could a competitor's name replace ours without the page feeling wrong?
Can the idea be said in one sentence? Is mobile composed, or just smaller?

## 10. Quality gates

- Lighthouse Performance ≥ 90, Accessibility ≥ 95 (documented setup).
- LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1.
- Contrast: 4.5:1 text, 3:1 large text and UI.
- Keyboard: every action reachable, focus always visible (gold, 2px, 3px offset).
- Zero horizontal overflow at 320, 360, 390, 430, 768, 1024, 1280, 1440, 1920.
- Screenshots at 1440 and 390 reviewed before every hand-off; anything not
  tested is reported as untested, not passed.

## 12. Rules adopted from Kimo's skills (taste-skill, impeccable, redesign, high-end-visual-design), 2026-12-13

- Hero holds at most 4 text elements: headline, a subtext of 20 words or fewer, and the CTAs. No price teaser or slogan strip inside the hero.
- Section headers are stacked (headline, then the lede below it). No split header with a small paragraph floating on the right.
- No uppercase eyebrow above each work scene. The scene's type is a plain sentence-case line under its name. Uppercase labels stay only on video tile captions.
- Headlines use `text-wrap: balance` and paragraphs use `pretty`, so no single orphaned word.
- In side-by-side price cards, titles, prices, lists and buttons line up across all cards (subgrid on desktop). Buttons are pinned to the bottom.
- There is a skip link, a favicon, og tags, and an active state on the nav link for the section in view.
- No em dash or en dash anywhere visible. No pure #000/#fff. Pressed state is scale(.98).
- Deliberately kept, against the skills: the brand fonts Inter Tight and Instrument Serif (approved by Kimo), and alternating pine and paper sections (from the Superside reference).

## 13. Testimonials and comments (2026-12-14, real content from Kimo)

- Three client testimonials, quoted exactly in Arabic, each with an English
  translation marked "Translated from Arabic": الغزالي (Porta Espresso Bar),
  حمزة (RoboGeex), جيسر (Jias Print). Name in Arabic as the client wrote it,
  company in English. No transliterated names.
- Layout: 3 columns at 900px and up, centred, each with an arch (Kimo's
  "قالوا عنا" series shape) showing that client's own ad; scroll-snap carousel
  below 900px. RoboGeex has a plain gold quote-mark arch: its ad shows an
  unveiled cartoon girl and cannot be shown.
- Kimo's testimonial videos are text-on-card animations, so the site uses the
  real text instead (readable, translatable, indexable).
- Social comments are NOT shown on the site (Kimo, 2026-12-14: not
  professional enough next to client testimonials). Only client testimonials.
- Porta Espresso Bar is a client (owner testimonial). Only a watermarked
  PREVIEW cut of its ad exists; replace with the final file before launch.

## 14. Scroll motion (2026-12-14, reference: Kimo's TEINTE screen recording)

One move per section, GSAP + ScrollTrigger (same library as the Next.js site,
so it ports directly). Starting states are set from JS only; with reduced
motion nothing is registered and the finished layout shows.
- Work (2026-12-14, Kimo's "Surface film" reference): a film strip of five
  full-width films (Since 1975, Rahhal, Crunch Box, Aurelia Gold, Dive watch).
  Each tilts in from below (rotateX 48deg, slight rotateZ, scale .72), lies
  flat at the centre with its title, then tilts out above. Vertical films sit
  on a blurred copy of their poster. Replaced the Nona expand and the Crunch
  split scene.
- Services: choosing a service deals the new preview card in, tilted, over
  the old one (user-triggered, 0.6s expo.out).
- Process: four sticky cards with a video each; the covered card shrinks to
  0.94 and dims. Desktop only; mobile shows plain cards.
- UGC: the four phones start as a fanned stack and deal out into the row
  (768px and up).
- Footer: a full-width "The Pivot" wordmark, sized by JS to span the width,
  letters rise into place as the footer scrolls in.
- Hero (added 2026-12-14): on load the headline rises word by word from a mask
  and the reel columns slide up; scrolling away fades the copy left and moves
  the three columns at different speeds.
- Prototype only: a gold bar tells a reviewer whose device has animations off
  that the motion is paused, with a "Show the motion" button (stored in
  localStorage). The real site keeps respecting reduced motion.

## 15. Homepage order (2026-12-15, Kimo approved, following Superside's homepage)

No prices and no form on the homepage. Order: hero, client strip (Porta Espresso Bar, Jias Print, RoboGeex; names as text until the logo files arrive), The challenge (pine, big statement), services, work (three films plus "See all work" to /selected-work), client testimonials, the four steps, "Why brands work with one team" comparison (The Pivot / a freelancer / an in-house designer; no numbers; rows become short cards on phones), a gold call-to-action band (Contact Us and WhatsApp), then the site footer. "What we need from you" and "Billed separately" moved to /pricing. The gold band is the one loud moment on the page; keep other sections pine or paper.
