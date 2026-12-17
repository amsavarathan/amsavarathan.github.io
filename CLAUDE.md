# CLAUDE.md: working on this portfolio

Read this first, then `README.md` (file map, how to add a case study). This is Amsavarathan K's
(Ams) personal portfolio: a Senior Product Designer, B2B SaaS. Live at https://amsavarathan.github.io
from the `main` branch of the `amsavarathan.github.io` repo (GitHub Pages, no build step).

## How Ams works
- Ams previews locally on his Mac at `~/Dev_ams/portfolio/static-site/` (open `index.html`), gives
  visual feedback in small rounds, and expects each change applied, checked and synced quickly.
- Act as a critical senior design partner: give an honest recommendation, but apply what he asks.
- Never invent project details, metrics or quotes. Ask him instead.
- Use only his real screens, recordings and photos. Never redraw or mock up product UI.
- Nothing goes public without his go-ahead. Pushing to `main` publishes the site within about a minute.
- He prefers concise copy. Keep his own wording where it exists and edit lightly.

## Workflow for a change
1. Edit the HTML/CSS directly. There are no generator scripts: the files are the source.
2. Check it: render with headless Chrome and look at the screenshot, at desktop (1440px) and phone (390px).
   `google-chrome --headless=new --no-sandbox --hide-scrollbars --virtual-time-budget=6000 --window-size=1440,3000 --screenshot=out.png file:///path/index.html`
3. If you copy files to Ams's Mac, verify them afterwards with `md5sum` on both sides. A stale copy was synced once.
4. If you changed `style.css` or `site.js`, bump the `?v=` suffix on their links in every page (GitHub Pages caches them for 10 minutes).
5. Commit to `main` with a clear message only when Ams says to publish.
6. Do not delete his files: move retired assets to `~/Dev_ams/portfolio/_originals/` on the Mac.

## Design rules (agreed with Ams; keep them)
- Small type overall: body 15px in case studies, 14px on the home page. Hero name clamp(30px, 3.2vw, 42px).
  Section headings max 28px.
- Charter Bold (self-hosted in `assets/fonts/`) is for display only: hero name, section headings, case-study
  titles and section titles, the contact heading and the popup heading. Item titles (cards, timeline,
  awards, collections) use Inter 600. Small labels use JetBrains Mono uppercase (`.label`).
- Restrained, Notion-like look. Warm neutrals, one blue accent (`--accent`), pastel tints for covers and tags.
- Text should not end awkwardly mid-line: `text-wrap: pretty/balance` is set globally. Keep paragraphs
  within `--measure` (680px) and wide media within `--wide` (1080px).
- No borders on case-study images. Rounded corners everywhere (`--radius` 16px).
- One heading per section. A small right-side `.label` is fine only when it adds a fact ("6+ years").
- Header: logo only (no name text), fixed height (it does not shrink on scroll), with a bottom line once scrolled.
- Contact block: left-aligned, white link chips. It is duplicated on index.html and about.html: change both.

## Components worth knowing
- **Logo** (`.cmpA`): Ams's "Compass A" mark, inlined as SVG in every page header so its hover works.
  At rest the "A" is upright. On hover or focus, 4 compass pins fade in (red north pin) and the needle swings
  in 0.6s with a gentle settle. Ams tried and removed: ring dots and a heading dot. Keep it calm.
  Gradient ids (`cmpAw`, `cmpAl`…) must stay unique on a page. `assets/favicon.svg` is the static mark.
  If you change the logo, change it in all pages (index, about, every `work/*.html`, `_template.html`).
- **Motion**: never ship GIFs. Convert to MP4 (`ffmpeg … -c:v libx264 -crf 22 -pix_fmt yuv420p -movflags +faststart -an`),
  make a `-poster.webp` from the first frame, embed as `<video autoplay muted loop playsinline preload="metadata">`.
  For loops, trim to one cycle where the last frame matches the first. Crop off any baked-in frame borders
  from Figma exports (they show as sharp edges).
- **GIF frames** (`figure.gif-frame`): lavender card (#F1F0F6) with a white "GIF" tag, matching Ams's
  Figma review file. Variants: `.wide` (centred), `.bleed` (crops off the right/bottom edge; `.tall` for
  portrait clips, `.right` to keep the right side in view), `.flush` (no padding, for his own recordings).
- **Covers**: home cards use real screens on a tinted dotted background (`.cover.blue/purple/green/orange`).
  Adaptive tabs uses a looping tab-strip video (`.tabs-loop`).
- **Analytics**: GoatCounter (dashboard amsavarathan.goatcounter.com, Ams's account). The `<script data-goatcounter>`
  tag sits before `</head>` in every page, including `_template.html`; résumé links carry `data-goatcounter-click`.
  It ignores file:// and localhost previews.
- **Awards popup**: the "2 awards" link in the hero opens `<dialog id="awards-dialog">` (handled in `site.js`).
- **Things I collect** (about page): intro and quote, then two equal cards full width, photos ~360px tall.
  The watch photo is rotated to landscape (`watches-land.webp`) and cropped to keep the glare out.

## Content decisions
- Home "Selected work": AI Formula Builder (featured), Workflow simulation, Remote lookup. "Smaller explorations":
  Adaptive tabs.
- An Avoma case study is in progress and is NOT public. Do not add or mention it anywhere on the site
  or in this repo (it is public) until Ams says the content is ready. Ask him for the details.
- Metrics on the site come from Ams's case studies, and he approved using them: AI Formula Builder 42% fewer
  formula tickets; Workflow simulation 96% happy path and 14% upsell. Don't add new numbers without his source.
- The phone number, email and résumé are intentionally public.
- The sketch and reading photos on the About page are low-resolution crops. Replace them if Ams sends originals.

## Next planned update
Add the Avoma case study when Ams is ready (copy `work/_template.html`), add its card to the top grid in
`index.html`, and update the "Next case study" links so the order stays sensible.
