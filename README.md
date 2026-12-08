# Amsavarathan K · Portfolio

Plain HTML, CSS and a little JavaScript. No build step: GitHub Pages serves the files as they are.

## Preview locally
Double-click `index.html` to open it in your browser. That's it.

## Structure
- `index.html`: home (hero, selected work, contact)
- `about.html`: about me, experience, awards, things I collect, contact
  (the contact block is the same on both pages: update both if your email or phone changes)
- `work/<slug>.html`: one page per case study
- `work/_template.html`: copy this to start a new case study (it lists every building block). Files starting with `_` are not published by GitHub Pages
- `assets/css/style.css`: all styles. Colours, fonts and widths are variables at the top
- `assets/js/site.js`: header border on scroll, copy-email button, and on case studies the reading bar
  and the contents list
- `assets/img/<slug>/`: images for each case study. `assets/img/covers/`: real screens used on covers.
  `assets/img/about/`: portrait. `assets/img/awards/`, `assets/img/beyond/`: photos
- `assets/fonts/`: Charter (regular, italic, bold, bold italic) as WOFF2. Bitstream Charter is free to
  redistribute (Bitstream's X11 licence). Inter and JetBrains Mono load from Google Fonts
- `assets/favicon.svg`: the Compass A favicon. The header logo is the same mark inlined as an SVG (`.cmpA`) so its hover animation works
- `Amsavarathan_K_Resume.pdf`: linked from the header and contact section

## Type system
Charter Bold for display only (hero name, section and case-study titles, contact). Inter for everything else, item titles in Inter SemiBold. JetBrains Mono for small labels. Sizes live as variables and rules in `assets/css/style.css`; keep the type small (body 15px in case studies, 14px on the home page).

## Case study page anatomy
1. "← All work" link, mono company label, title, lede
2. Properties row: Role, Timeline, Team, Platform (`.props`). Only fill what you know
3. Cover (`.cover.cover-wide`): the same cover as the home card, bigger
4. "At a glance" box: Problem, Solution, Outcome (`.glance`)
5. Numbered sections (`.sec-label` with `01`, `02`… plus an optional phase: Research, Solution, Outcome)
6. "Next case study" card at the bottom (`.next-card`)
On screens wider than 1360px, a contents list appears on the left automatically (built from the `<h2>`s).

## Add a case study
1. Copy `work/_template.html` to `work/<slug>.html` and replace the CAPS text.
2. Put images in `assets/img/<slug>/` (PNG or WebP, about 2000px wide, ideally under 1 MB each).
   For animations, use MP4 instead of GIF (10x+ smaller). Convert with:
   `ffmpeg -i in.gif -movflags +faststart -pix_fmt yuv420p -vf "scale='min(1600,iw)':-2:flags=lanczos,fps=24" -c:v libx264 -crf 27 -preset slow out.mp4`
   and embed with
   `<figure><video src="...mp4" poster="...-poster.webp" autoplay muted loop playsinline preload="metadata" aria-label="..."></video></figure>`
   (see ai-formula-builder.html).
3. In `index.html`, copy a card block inside `#work`, set its `href`, cover, labels and tags.
4. Point the previous case study's "Next case study" card at the new page.
5. Commit to `main`. The live site updates in about a minute.

## Home page work section
1. **Selected work** (`.work-grid`, 3 columns): AI Formula Builder (featured tag), Workflow simulation, Remote lookup
2. A thin divider with the label "Smaller explorations", then the `.explore` grid: Adaptive tabs
New end-to-end case studies go in `.work-grid`.

## Covers
Covers use the real screens from Figma, never redrawn versions. Export at 2x for sharpness.
- One screen: `<div class="cover blue"><img class="shot" src="..." alt=""></div>`
- A tall panel: `<img class="shot narrow" ...>`
- Several panels: `<div class="cover green"><div class="panels"><img ...><img ...><img ...></div></div>`
- Tints: `blue`, `purple`, `green`, `orange`, `mint`, `dark`. Add `cover-wide` on case-study pages
- The hover label is `<span class="peek">Read case study →</span>` inside the cover

## Photos (about.html)
- Awards: `assets/img/awards/*.webp` inside each `.award .media`
- Things I collect: `assets/img/beyond/diecast.webp` and `watches-land.webp` (WebP, about 2000px wide)
- Portrait: `assets/img/about/profile.webp`

## Update the resume
Replace `Amsavarathan_K_Resume.pdf` with a file of the same name, so the link stays the same.

## Working with Claude
See `CLAUDE.md` for the conventions, design rules and decisions to keep when editing this site.
