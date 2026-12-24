# Gem website

Static site for the Gem Discord bot, served by GitHub Pages at gem.is-a.bot. No build step and no dependencies.

| Path | What it is |
| --- | --- |
| `index.html` | Home page: features and examples |
| `docs.html` | Setup, commands, memory and limits |
| `safety.html` | Warnings and how a message is handled |
| `tos.html`, `privacy.html` | Legal pages, English and Bahasa Indonesia |
| `404.html` | Not-found page (uses root-relative links) |
| `assets/site.css`, `site.js` | Shared design system, header menu, footer |
| `assets/home.css`, `home.js` | Home, docs and safety pages |
| `assets/legal.css`, `legal.js` | Language switch, contents list, print styles |

## Editing

- Header and footer are repeated in each HTML file, so change all six.
- Legal pages: edit the text in both `<article data-doc="en">` and `<article data-doc="id">`. If you add or rename an `h2`, update that language's contents list too.
- Keep heading `id`s stable so existing links keep working.
- The home, docs and safety pages summarise the Terms and Privacy Policy. When limits, memory or commands change, update both.

Preview locally with `python3 -m http.server`, then open http://localhost:8000.
