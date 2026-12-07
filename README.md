# Zone Engineering &amp; Construction — drafting build (Albanian)

A complete website for ZONE GROUP ENGINEERING &amp; CONSTRUCTION.
Plain HTML, CSS and JavaScript. No build tools, no dependencies, no
monthly fees — the same footing as the Zone Real Estate site.

Double-click `index.html` to see it. Everything works offline except
the web fonts, which need an internet connection.

---

## Relationship to Zone Real Estate

This is a sibling build, not a copy. What carries over unchanged:

- the file architecture (one content file, one builder, one motion engine)
- the typographic scale and the three type families
- the 1180px shell, the 940 / 720 / 560 / 430 breakpoints
- card proportions, the filter-bar mechanic, the reveal-on-scroll system
- the reduced-motion contract: everything ambient stops, nothing is
  left stuck invisible

What is deliberately different is the **motion DNA**, because the two
brands are selling different things.

Real Estate flows. Its rule is "down and to the right": waves travel,
a liquid gauge fills and its meniscus overshoots and wobbles, the
cursor drags a viscous smear, blobs deform on unequal cycles. That is
right for property — warm light in dark space, lit windows at night.

Engineering measures. Precision doesn't overshoot, so nothing here
bounces. Lines draw, layers stack, markers snap.

| Real Estate | This build |
|---|---|
| liquid gauge, spring meniscus | elevation rule, right edge, reads a level and holds it |
| wave dividers, choppier with scroll | section lines with a centre tick, static |
| surfacing: rise + blur into focus | reveal: rise, sharp from the first frame |
| five blobs on 37–61s cycles | fixed blueprint grid, two near-still masses |
| pointer wake lagging at 0.055 | drafting crosshairs tracking at 0.35 |
| droplet falling forever in the wordmark | section marker that draws once, then holds |
| card corners deform on hover | copper rule draws across the card's top edge |
| `--settle`, with overshoot in the curve | `--draft`, which stops dead |

The palette does the rest of the work.

---

## The palette

Set once, at the top of `style.css`, and used by name everywhere else.
No hex codes are repeated in individual components.

```css
--background: #14110F;   /* page base            */
--surface:    #211C18;   /* cards, forms, panels */
--primary:    #C78157;   /* CTAs, key accents    */
--secondary:  #D4C2AF;   /* supporting details   */
--text:       #F7F1EA;   /* primary type         */
```

Everything else derives from those five: `--text-mid` / `--text-dim` /
`--text-faint` are opacity steps off `--text`, the architectural line
colours are opacity steps off `--secondary`, and `--gradient` runs
`--primary → --secondary`.

**To restyle the whole site, change those five values.** Because the
derived tokens are computed from them, the contrast relationships hold.

Primary is used sparingly on purpose — CTAs, the eyebrow leader lines,
section markers, the active filter, the final timeline node. If you add
copper to more places it stops reading as emphasis.

---

## The files

| File | What it is | Do you edit it? |
|---|---|---|
| `content.js` | Phone, email, all text, services, projects | **Yes — this is your file** |
| `images/` | Illustrations | **Yes — put photos here** |
| `index.html` | Page structure | No |
| `style.css` | All visual design and CSS animation | Only to change the look |
| `script.js` | Builds every section from your data | No |
| `drafting.js` | The motion engine | No |
| `build_placeholders.py` | Regenerates the sample project artwork | No — one-off utility |

---

## Step 1 — Your contact details

At the top of `content.js`:

```js
const DISPLAY_PHONE = "+383 49 588 211";
const CALL_PHONE    = "+38349588211";
const EMAIL         = "info@zonegroup-ks.com";
const CITY          = "Prishtinë & Mitrovicë, Kosovë";
const SITE_URL      = "https://engineering-construction.zonegroup-ks.com/";
```

**DISPLAY_PHONE** is what visitors see — reformat it however you like.
**CALL_PHONE** is what actually gets dialled: country code, then digits
only, no spaces.

**EMAIL is a placeholder — change it before you go live.** The quote
form sends there.

## Step 2 — The services

The eight services in `content.js` each look like this:

```js
{
  id: "hvac",
  icon: "hvac",
  title: "HVAC",
  headline: "Komfort, klimë dhe efikasitet për çdo hapësirë.",
  text: "Sisteme ngrohjeje, ventilimi dhe klimatizimi…",
  items: ["Ngrohje dhe ftohje", "Ventilim dhe rekuperim", …]
},
```

`title`, `headline` and `text` show on the card. `items` is the scope
list that appears when the card is opened.

`icon` must be one of: `engineering`, `systems`, `hvac`, `construction`,
`steel`, `assembly`, `fitout`, `renovation`. Anything else falls back to
the engineering glyph rather than breaking.

Add or remove services freely — the grid reflows and the numbering
(01, 02, 03…) recalculates itself.

## Step 3 — Your projects ⚠

**The page shows only published, completed projects.** The six entries
in `content.js` now are structural samples, not real work, and they
never appear on the page. While there is no published, completed
project, the whole Projects section, the line above it and the
**Projektet** link in the desktop and mobile menus are left off the
page. The first published, completed project brings them all back,
under the heading **Projekte të realizuara** ("Completed projects" in
English). Nothing else needs to be switched.

A project is shown when all three fields say so:

```js
{
  placeholder: false,  // a real project, not a sample
  published: true,     // show it on the page
  completed: true,     // the work is finished
  name: "Emri i projektit",
  category: "Komercial",
  …
}
```

Copy one of the sample blocks, fill in the real details, then set the
three fields as above. **Leave `placeholder: true` on anything that is
still sample text**: that is what keeps a made-up project off the page.
The samples' artwork still has **SHEMBULL — ZËVENDËSO** printed into it,
so replace the image too.

`category` must match one of the filter values in `PROJECT_FILTERS`
exactly, including capitals and the ë, or the filter won't find it.

No statistics, client names, years or completed-project claims are
invented anywhere on this site. If you want a "years of experience" or
"projects completed" figure in the hero, send me the real number and
I'll add it.

## Step 4 — Your own photos

The site ships with drawn technical illustrations, so it looks finished
straight away and there is nothing to license. To use real photographs:

1. Put the files in the `images` folder.
2. Name them simply, with no spaces and **no Albanian special
   characters** — `instalim-hvac.jpg`, not `instalim hvac ë.jpg`.
   Web servers handle ë and ç in filenames badly.
3. Change that entry's `image:` line to match exactly.

Resize photos to about 1600px wide first. Straight-from-the-phone
photos are often 5MB each and will make the site slow.

If a filename doesn't match, that card shows a placeholder instead of
breaking.

**What photographs work here:** mechanical rooms, ductwork runs, ceiling
installations before the tiles go in, steel fabrication and on-site
assembly, fit-out in progress, finished interiors, engineers reading
drawings on site. Clean, organised, well-lit.

**What to avoid:** workers posing in helmets, handshakes, hazard tape,
dusty chaotic sites, and stock photos of skyscrapers you didn't build.
They read as generic contractor, which is the one thing this design is
built to avoid.

---

## The quote form

There is no server and no database, so the form doesn't email anything
by itself. When someone fills it in correctly, it opens **their** mail
app with a pre-written message addressed to you — name, phone, object
type, selected services and description already filled in.

This is deliberate: it keeps the site free to host, keeps you off
anyone's monthly plan, and means there is no visitor data sitting in a
database to protect.

Validation runs in Albanian and checks the name, a plausible phone
number, email format if one is given, at least one service selected,
and a description of at least ten characters. Errors clear as soon as
the visitor starts fixing them.

**If you'd rather have submissions arrive in an inbox automatically**,
that needs a form service (Formspree, Netlify Forms) or a small
back end. Ask and I'll wire it in — it's about a ten-line change in
`script.js`.

---

## Put it online with GitHub Pages (free)

This is intended to live in its **own repository**, separate from
`zone-real-estate`.

1. Create a new **public** repository on GitHub, e.g.
   `zone-engineering-construction`.
2. Upload all these files, keeping `images` as a folder.
3. Go to **Settings → Pages**.
4. Set **Source** to `Deploy from a branch`, branch `main`, folder
   `/ (root)`. Save.
5. Production URL / canonical website:
   `https://engineering-construction.zonegroup-ks.com/`

### Custom domain (configured)

1. The included `CNAME` file is already configured with:
   `engineering-construction.zonegroup-ks.com`
2. Point that subdomain/DNS at GitHub Pages. Their guide lists the exact records:
   https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site
3. Back in **Settings → Pages**, confirm the custom domain and enable
   **Enforce HTTPS** once GitHub validates DNS.

## Making updates later

Edit `content.js`, upload it, done. You can edit it directly on GitHub —
click the file, click the pencil, edit, commit. The live site updates
within a minute or two.

---

## Accessibility and behaviour

- Every card is keyboard-reachable and opens with Enter or Space.
- The detail panel traps nothing, closes on Escape or backdrop click,
  and returns focus to the card that opened it.
- There's a skip link to the main content.
- Under **prefers-reduced-motion** every animation stops and all
  content is forced visible — including the timeline rule, the systems
  diagram and the wordmark, which are drawn by animation.
- The header nav marks the section you're currently in.

## Tuning the motion

All in `style.css`, at the top in `:root`:

- `--draft` — the main easing curve. It has no overshoot, on purpose.
  If you want a softer, springier feel, raise the third number above
  `1` — but that will start to read as the Real Estate build.
- `--drift` — scroll velocity, written by `drafting.js`. It only lifts
  the background grid very slightly. Find `.field__grid` and raise the
  `0.006` for a stronger reaction.

**To calm the background:** `.field__mass--a` and `--b` have `opacity`
of `0.16` and `0.07`. Lower them, or delete the two `<span>` masses
from `index.html`.

**To turn off the cursor crosshairs:** delete the `<div class="guides">`
block from `index.html`.

**To remove the elevation rule:** delete the `<div class="rule">` block
from `index.html`. Nothing else depends on it.

---

## Security

- GitHub Pages serves over HTTPS automatically. Nothing to configure.
- No database, no login, no server code, so the usual ways sites get
  broken into don't apply.
- Nothing about visitors is collected or stored. They read the page and
  contact you.

## Languages (SQ / EN) and Zone Group navigation

Albanian stays the default; English is built in and needs no setup, service or build step.

- **Switching:** the SQ / EN switch sits in the Zone Group bar at the top of the page and in the group band at the bottom. The English page can also be opened directly: `https://engineering-construction.zonegroup-ks.com/?lang=en`.
- **Remembered everywhere:** the choice is kept in the address (`?lang=en`), in a cookie shared by every `*.zonegroup-ks.com` site, and in localStorage. Every link to another Zone Group website carries the language, so visitors continue in the same language from site to site.
- **Zone Group bar:** the bar above the site header links back to the main website and opens a panel with all 14 companies by field; this company is marked "You are here".
- **`i18n/en.js`** is this site's English dictionary (exact Albanian text → English). When you change or add Albanian text in the HTML or content files, update the same sentence there; any text not listed stays in Albanian on the English page.
- **`images/en/`** holds the English copies of the illustrations that contain text; the English page swaps them in automatically.
- **Form messages** (the email or WhatsApp text the form prepares) are written in the visitor's language.
- **`zg/`** holds the shared Zone Group files (`zg-i18n.js` language engine, `zg-nav.js` group bar and company panel, `zg.css`). They are identical in all 15 repositories; if you ever change them, copy the same files to every repository.

## License

Copyright © 2026 Zone Group. All rights reserved.

This is not open-source software. The code, text, images and design in
this repository and on the website built from it may not be copied,
modified, redistributed or reused, in whole or in part, without written
permission from Zone Group. See [`LICENSE`](LICENSE) for the full terms.

To request permission, write to info@zonegroup-ks.com.
