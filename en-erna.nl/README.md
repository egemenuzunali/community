# en-erna.nl

Static website for **En Erna**. No build step, no dependencies — three HTML pages,
one stylesheet, one script. Open `index.html` in a browser and it works.

```
en-erna.nl/
├── index.html          Home
├── wie-ik-ben.html     About (mirrors the existing /wie-ik-ben/ URL)
├── contact.html        Contact + form
├── assets/css/style.css
├── assets/js/main.js
└── README.md
```

## ⚠️ The copy is placeholder copy

The original en-erna.nl could not be reached from the environment this was built in
(the domain is blocked by the network egress policy — every request is refused with
`403` at the proxy before it reaches the server). So **none of Erna's real text,
services, figures, reviews or contact details are in here.** Nothing was invented in
their place.

Every piece of text that still needs replacing is wrapped in `<span class="ph">`, which
renders with a yellow highlight so it is impossible to miss in the browser. Find them all:

```bash
grep -c 'class="ph"' *.html          # how many are left
grep -n  'class="ph"' index.html     # where they are
```

When the real copy is in, delete the `.ph` rule in `assets/css/style.css`
(it's marked with a comment) and the highlight disappears everywhere at once.

### Checklist

| Where | What to replace |
| --- | --- |
| `index.html` hero | Headline, intro paragraph, three statistics |
| `index.html` chips | The four floating labels on the hero illustration |
| `index.html` `#waarom` | Section heading + four value cards |
| `index.html` `#werkwijze` | Section heading, intro, five process steps |
| `index.html` `#aanbod` | Six service cards — name, category tag, description, rating |
| `index.html` `#ervaringen` | Four reviews — only use real ones, with permission |
| `index.html` CTA | Heading, intro, e-mail, phone, address |
| `wie-ik-ben.html` | Full bio, beliefs, education. Nothing here is factual yet |
| `contact.html` | Contact details, opening hours, subject options |
| all pages | Footer bio, social links, KvK, VAT id, legal page links |
| all pages | `<title>`, `<meta name="description">`, `og:` tags |

### Images

Every photo is a dashed placeholder frame labelled with what belongs there
(`Foto van Erna`, `Portretfoto`, `Sfeerfoto`, and the six service card images).
Drop real images in `assets/img/` and swap each `.art__photo` / `.card__media`
block for an `<img>` with a descriptive `alt`.

## Contact form

There is no backend. Until one exists, `assets/js/main.js` hands the submission to the
visitor's own mail client so nothing typed gets lost. Point `data-mailto` on the
`<form>` in `contact.html` at the real address.

To use a hosted form service instead, give the `<form>` an `action` and `method`,
and delete the contact-form block in `main.js`.

## Design

Rebuilt in the visual language of the supplied reference screenshots.

- **Colour** — `#5b4be8` indigo primary, `#efedfd` tint, `#c9c4f7` lavender highlight
  brush, `#101018` ink, cool indigo-biased greys, `#f6f6fb` wash, six soft category tints.
- **Type** — Plus Jakarta Sans 600–800 for display (tracking `-0.03em`), Figtree for
  body and UI. Both from Google Fonts, with system fallbacks.
- **Theme** — deliberately single (light); every colour is painted explicitly, so the
  page holds up on any host background.
- Tokens live at the top of `style.css`. Change the palette there, not in components.

Accessibility: skip link, semantic landmarks, visible focus rings, labelled form
controls, `aria-current` on the active nav item, and `prefers-reduced-motion` honoured.

## Deploying

It is a static folder — any host works.

```bash
npx serve .                  # local preview at http://localhost:3000
```

Netlify / Vercel / Cloudflare Pages: point them at this directory, no build command,
publish directory `.`.

To get the pretty URLs the old site used (`/wie-ik-ben/` rather than
`/wie-ik-ben.html`), either enable "clean URLs" in the host's settings or move each
page into its own folder as `index.html`.

## Moving this into its own repository

It was committed here because `egemenuzunali/en-erna.nl` did not exist yet and this
session's GitHub app is not permitted to create repositories
(`403 Resource not accessible by integration`). Once you have created that repo:

```bash
git clone https://github.com/egemenuzunali/en-erna.nl.git
cp -r en-erna.nl/. ../en-erna.nl-repo/   # from this folder
cd ../en-erna.nl-repo && git add . && git commit -m "Add website" && git push
```
