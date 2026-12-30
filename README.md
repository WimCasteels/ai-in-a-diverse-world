# AI in a Diverse World: website

A static website with no build step. Open `index.html` or put the folder on any static host (Netlify, GitHub Pages, Cloudflare Pages, your own server).

## Changing content

All content is in **`js/data.js`**:

- `SITE`: links to Spotify, Apple Podcasts, YouTube and RSS. An empty link is hidden.
- Per episode, `keywords` (the labels) and `color` (coral, amber, teal, indigo, rose or green).
- `HOSTS`: bios, photos (put them in `assets/`) and contact details (`contact`: email and LinkedIn). The podcast has no inbox of its own: people reach the hosts directly, under "Get in touch" and on the host cards.
- `EPISODES`: one object per episode. Copy one, change the fields, done. The overview page and episode page update automatically.
  The six episodes in the file are **examples** (`example: true`). Replace or remove them.

## Pages

| File | Contents |
|---|---|
| `index.html` | The overview page: slogan and listen links, the 6 episodes of season 1 (`#episodes`), Meet the guests with a photo per guest (`#guests`, from the `guest` of each episode), about the podcast with themes and hosts (`#about`), contact with the hosts via email and LinkedIn (`#contact`) |
| `episode.html?id=1` | Episode page: player, summary, takeaways, **Try this**, chapters, sources, transcript, guest |
| `privacy.html` | Privacy statement (draft) |

The menu (Episodes, Guests, About, Contact) jumps to the sections of the overview page.

## Preview locally

```
python -m http.server 8123
```

Then go to http://localhost:8123.

## Later

- Episode pages are built with JavaScript. For better findability on Google (especially transcripts), you can later switch to a static site generator (for example Eleventy or Astro) or have the podcast host generate the pages.

## Search engines

The site is **not findable** in Google and other search engines: every page has `<meta name="robots" content="noindex, nofollow">`.
To make it findable later, remove that line from `index.html`, `episode.html` and `privacy.html`.
There is deliberately no `robots.txt` that blocks the site: if it did, Google couldn't read the noindex instruction.

## Updating the site

Browsers keep `css/style.css`, `js/data.js` and `js/main.js` in their cache. After changing them, raise the number in `?v=2` (to `?v=3` and so on) in `index.html`, `episode.html` and `privacy.html`, so visitors get the new version straight away.

## Logo

The logo is drawn by `logo-varianten/make_logos.py` (variant 2). Running it writes `assets/logo.svg` (site), `assets/logo.png` (social previews), `assets/icon.png` (tab and header icon) and `logo-varianten/cover-3000.jpg` / `.png` (3000 × 3000 cover for Spotify and Apple Podcasts). The old logo is kept as `assets/logo-original-2026.png` and `assets/logo-original-zonder-jaartal.png`.

## Not published

`.gitignore` keeps working files out of the GitHub repository, so they stay on your computer only: the `logo-varianten/` folder (variants, script and cover art), `assets/concept.pdf`, the original logos and the `.claude/` folder. The site itself does not use any of them.
