# J. GARDIEN — Website Creative & Build Brief
### TIMMER & ONDERHOUDSBEDRIJF · Luxury bathrooms · Bespoke carpentry · Contracting

---

## 0. The one line

> **Niet geproduceerd. Gemaakt.**
> *Not manufactured. Made.*

Everything on this site serves that idea. Joey's edge isn't price or speed — it's the human hand. In a year where the entire web looks AI-generated, a site that visibly *feels made by a craftsman* is not decoration. It's the conversion strategy.

---

## 1. Positioning

Joey is not "a contractor with a website." He's a **maker of permanent things for people who can tell the difference.** The site should feel closer to a furniture atelier or an architecture studio than a tradesman's listing.

**Who we're talking to:**
- Affluent NL homeowners renovating kitchens, bathrooms, whole homes
- Architects & interior designers looking for a joiner who won't ruin their drawings
- Developers / project managers on high-end builds

What they're actually deciding: *"Will this person treat my home like a craftsman, or like a job?"* The site has to answer that in the first 5 seconds — before a single word is read.

---

## 2. Why this direction wins in 2026 (the anti-slop argument)

The dominant 2026 shift is a backlash against AI visual sameness. The premium end of the web is moving toward what designers are calling **"barely-there UI"** and **"proof of life"** — restrained, editorial, tactile, human. Luxury and craft brands are leading it.

Translated for Joey:
- **Quiet, not loud.** No SaaS gradients, no shouting. Confidence.
- **Tactile.** Grain, wood, stone, brass — real texture, real photography.
- **Editorial.** Big type, generous whitespace, asymmetric layout — like a design magazine, not a template.
- **Founder-led.** People connect to the maker. Joey's face, hands, and story are an asset — use them.

Pick 2–3 of these and execute them with discipline. Trends make a site feel current; judgement makes it convert. We're going **restrained editorial luxury + tactile texture + founder story.** That's it. No bento grids, no glassmorphism, no kitchen-sink.

---

## 3. Art direction

### Mood
Workshop meets gallery. Dark, warm, slow, deliberate. The feeling of walking into a quiet showroom that smells of oak and oil.

### Colour palette
Echoes the logo (white on near-black) and adds warmth so it never feels cold/corporate.

| Role | Hex | Use |
|---|---|---|
| Ink (base) | `#111110` | Backgrounds, near-black, never pure `#000` |
| Charcoal | `#1C1B19` | Section blocks, cards |
| Bone | `#F4F1EA` | Light sections, body text on dark |
| Stone | `#C7BFB1` | Muted secondary text, dividers |
| Brass (accent) | `#B68A5E` | Used sparingly — links, key lines, hover. The only "colour." |
| Walnut | `#3A2C22` | Optional deep-brown texture sections |

Discipline rule: **one accent.** Brass appears rarely enough that it always means something.

### Typography
Echo the logo's bold condensed wordmark in the display face, then a clean humanist face for reading. All free / self-hostable on Netlify.

**Primary recommendation:**
- **Display / headlines:** `Bricolage Grotesque` (characterful, slightly imperfect, variable — reads "made by a person")
- **Body / UI:** `Geist` or `Inter` (clean, modern, invisible)

**Alternate (more classic-luxury):**
- **Display:** `Fraunces` (variable serif, ink-traps, editorial warmth)
- **Body:** `Geist`

Type rules: oversized headlines, tight tracking on display, lots of line-height on body, NL and EN must both look intentional (Dutch words run long — test `ONDERHOUDSBEDRIJF` at every size).

### Texture & imagery
- Subtle **film grain / noise overlay** site-wide (1–4% opacity) — kills the sterile digital flatness instantly.
- Real photography only. **Zero AI images.** (The one thing that would undermine the whole pitch.)
- Wood grain / stone as section backgrounds, used quietly.

### Motion
Barely-there. The site should feel calm, not animated.
- Slow scroll-reveals (fade + 12px rise, long easing), *not* everything bouncing in.
- One slow parallax on a hero texture.
- One signature interaction (see §9). That's the budget. Restraint reads as expensive.

### The slop tells to avoid (print this on the wall)
- ❌ Purple/blue gradient blobs
- ❌ Centred hero + big rounded pill button + three feature cards with icons
- ❌ `rounded-2xl` + default drop-shadow on every card
- ❌ Generic stock "handshake / team smiling" photos
- ❌ Emoji bullets, "✓ Quality ✓ Trust ✓ Service"
- ❌ Everything symmetrical and predictable
- ❌ AI hero images with that plasticky sheen
- ❌ Copy like "We deliver quality solutions for your needs"

---

## 4. Site map

Single long scrolling page (fast to build, great for a launch), with room to add individual project pages later via a CMS.

1. Hero
2. Philosophy / proof-of-life
3. Specialisms (the 4 services)
4. Selected Work (portfolio)
5. Process
6. Materials
7. The maker (Joey's story)
8. Trust (testimonials / credentials)
9. Service area + local SEO
10. Contact / request a quote
11. Footer

Sticky, barely-there nav that appears on scroll-up. NL/EN toggle top-right.

---

## 5. Section-by-section + bilingual copy starters

> Copy below is a *starting point* in Joey's voice — calm, confident, no fluff. Tighten with him.

**1 · Hero**
- NL: `Maatwerk timmerwerk en luxe badkamers.` / tagline `Niet geproduceerd. Gemaakt.`
- EN: `Bespoke carpentry and luxury bathrooms.` / tagline `Not manufactured. Made.`
- Logo centred or top-left, one line of text, one quiet CTA (`Bekijk het werk` / `See the work`). A dark textured image or slow video behind.

**2 · Philosophy**
- NL: `Elk project begint met hout, steen en een tekening. Wat overblijft is iets dat blijft.`
- EN: `Every project starts with wood, stone and a drawing. What's left is something that lasts.`

**3 · Specialisms** (four, equal weight, editorial not card-grid)
| NL | EN |
|---|---|
| Luxe badkamers | Luxury bathrooms |
| Maatwerk timmerwerk | Bespoke carpentry & joinery |
| Verbouw & renovatie | Renovation & contracting |
| Onderhoud | Maintenance |

**4 · Selected Work** — large image-led, asymmetric. Each project: photo, title, location, one line. This is where the before/after slider lives (§9).

**5 · Process** — four steps:
- NL: `Kennismaking → Ontwerp → Vakwerk → Oplevering`
- EN: `Consultation → Design → Craft → Delivery`

**6 · Materials** — the luxury hook. A wall of material textures (oak, walnut, travertine, marble, brushed brass, oiled steel) where hover reveals the name:
- `Eik / Oak`, `Noten / Walnut`, `Travertijn / Travertine`, `Marmer / Marble`, `Geborsteld messing / Brushed brass`

**7 · The maker** — Joey's face, hands, workshop. First person.
- NL: `Ik ben Joey Gardien. Ik bouw alsof het mijn eigen huis is.`
- EN: `I'm Joey Gardien. I build it like it's my own home.`

**8 · Trust** — testimonials (real, even if just 2–3 to start), years of experience, any certifications/guarantees (`garantie`, KvK number, VCA if applicable).

**9 · Service area** — list regions (`[VUL REGIO IN — bv. Noord-Holland, Randstad]`). Critical for local SEO.

**10 · Contact** — Netlify form: name, email, phone, project type (dropdown), message. Plus direct WhatsApp/phone (contractors get hired by phone). CTA: `Vraag een offerte aan` / `Request a quote`.

---

## 6. Bilingual strategy

- **Default NL** (his market is Dutch). Clean EN toggle for architects/expats/internationals.
- Implement as either: (a) JS toggle swapping `data-nl` / `data-en` text, or (b) two routes `/` (NL) and `/en/` — route version is better for SEO.
- Add `hreflang` tags so Google serves the right language.
- Design the toggle — small, brass, `NL · EN`. Never a default browser dropdown.
- Watch layout: Dutch strings are ~20% longer. Build flexible.

---

## 7. Image art direction + Unsplash placeholders

**Look for:** dark, moody, real craftsmanship. Warm light. Texture. Hands at work. Materials in close-up. Finished bathrooms that look architectural, not catalogue.
**Avoid:** bright airy stock kitchens, smiling models, anything that looks staged or American-suburban.

Search URLs (drop the query into `unsplash.com/s/photos/`):

| Section | Unsplash searches |
|---|---|
| Hero / texture | `dark walnut wood grain`, `oak texture`, `carpenter workshop dark` |
| Bathrooms | `luxury bathroom marble`, `freestanding bathtub stone`, `minimalist dark bathroom`, `travertine bathroom` |
| Carpentry | `bespoke joinery`, `wood workshop hands`, `custom cabinetry`, `carpenter tools wood` |
| Materials | `marble texture`, `travertine stone`, `brushed brass`, `walnut wood`, `oak plank` |
| Renovation | `home renovation interior`, `interior construction luxury` |
| The maker | `craftsman portrait workshop`, `hands working wood` |
| Process | `architectural drawing wood`, `measuring wood workshop` |

> Note: Unsplash retired the old `source.unsplash.com/random` hotlink trick. Hand-pick, **download, and optimise** (WebP/AVIF, sized to use) — random hotlinking will tank performance and look generic. When you build, I can wire in specific picked URLs.

---

## 8. Tech & Netlify build notes

- **Forms:** Netlify Forms — `data-netlify="true"` + honeypot. Add a `/bedankt` (thank-you) success page.
- **Fonts:** self-host via Fontsource or `/fonts` — don't blow Lighthouse on Google Fonts requests. Variable fonts keep it light.
- **Performance:** lazy-load images, AVIF/WebP, preload the hero. Target Lighthouse 95+. Performance *is* perceived quality.
- **Local SEO (this is what gets him hired):**
  - `LocalBusiness` schema.org JSON-LD (name, address, area served, phone, services)
  - Real location keywords in copy + `<title>`/meta per region
  - Push him to set up a **Google Business Profile** day one — for a contractor this drives more leads than the site alone
- **i18n:** `hreflang` + lang routes as above.
- **Redirects:** `_redirects` file for clean URLs / language routing.
- **Favicon / OG:** generate from the JG monogram. Set OG image (a hero shot) so WhatsApp/LinkedIn shares look premium.
- **CMS (phase 2):** Decap/Netlify CMS so Joey can add projects himself without touching code.

---

## 9. The signature moments (the "blow his mind" bit)

Don't do all of these — pick **two**.

1. **Material-led hero.** Dark walnut/stone texture, slow subtle parallax, the JG monogram, one line, one CTA. Calm and confident. Sets the tone in one screen.
2. **Before / after slider** on a hero bathroom project. Drag-to-reveal. Instantly proves the value — nothing sells a renovation like the transformation.
3. **The materials wall.** Hover a material → its name fades in (`Eik / Oak`). Tactile, interactive, on-message, cheap to build.
4. *(Optional)* Magnetic CTA button + a subtle custom cursor. Tasteful only — one wrong move here tips into gimmick.

My pick for max impact / min risk: **#1 + #2.** The before/after alone will sell more jobs than any copy.

---

## 10. Build order (so you can move fast)

1. Layout skeleton + type + colour tokens (get the *feel* right before content)
2. Hero + nav + NL/EN toggle
3. Specialisms + Work (with before/after)
4. Process + Materials
5. Maker + Trust + Service area
6. Contact form + Netlify wiring + thank-you page
7. SEO/schema/OG/favicon + perf pass
8. Ship to Netlify, hand Joey the keys (and a Google Business Profile)

---

*Brief prepared for Dust & Colour. Voice and copy to be finalised with Joey — every line above is a strong default, not a constraint.*
