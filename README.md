# leonhardhennig.github.io

Personal academic website of Leonhard Hennig, built with [Hugo](https://gohugo.io/) and the
[Blowfish](https://blowfish.page/) theme (imported as a Hugo module, see `config/_default/module.toml` and `go.mod`).

## Testing changes locally

- Install Go and Hugo **extended** (the version pinned in `.github/workflows/deploy.yml`, currently 0.171.2), see https://gohugo.io/installation/
- Run `hugo server` in the top-level directory and open http://localhost:1313
- Update the theme with `hugo mod get -u`

## Deployment to GitHub Pages

1. Push this folder to the `master` branch of `leonhardhennig/leonhardhennig.github.io`.
2. In the repository settings, under *Pages*, set *Source* to **GitHub Actions**.
3. Every push to `master` runs `.github/workflows/deploy.yml`, which builds the site and publishes it at https://leonhardhennig.github.io/.

## Where things are

| What | Where |
|---|---|
| Name, headline, photo, social links, footer copyright | `config/_default/languages.en.toml`, photo: `assets/media/authors/me.png` |
| Homepage (about, research summary, featured projects and publications, code and data) | `content/_index.md`, header layout: `layouts/partials/home/custom.html` |
| Research page | `content/research/index.md` |
| Systems and projects | `content/projects/<name>/index.md` (`featured: true` shows a project on the homepage) |
| Publications | `content/publications/<name>/index.md` (`featured: true` shows a paper on the homepage) |
| Supervision | `content/supervision/index.md` |
| CV (experience, education, languages, service, talks) | `content/cv/index.md` |
| Contact | `content/contact/index.md` |
| E-mail address (rendered obfuscated; use `{{< obf-email >}}` in content instead of a mailto link) | `obfuscatedEmail` in `config/_default/languages.en.toml`, `layouts/partials/obf-email.html`, `assets/js/obf-email.js` |
| Menu | `config/_default/menus.en.toml` |
| Theme settings (colour scheme, header, homepage, article and list options) | `config/_default/params.toml` |
| Publication templates and styling | `layouts/publications/`, `layouts/partials/publication/`, `assets/css/custom.css` |
| Homepage shortcodes `featured-projects` and `publications` | `layouts/shortcodes/` |

## Adding a publication

Copy an existing folder in `content/publications/`, rename it, and edit `index.md`. In the `authors` list,
`me` stands for Leonhard Hennig and is highlighted. `links` entries (`type`: `pdf`, `preprint`, `source`, `code`,
optional `label`) and `doi` become buttons. Optionally add a `cite.bib` file to the folder to show a *Cite* button.
