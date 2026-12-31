# CONTEXT.md — Edy's Vehicle Physics Documentation

## Purpose

Hand-written documentation site for **Edy's Vehicle Physics (EVP)**: an easy to use vehicle physics package for Unity. Published at [https://evp.vehiclephysics.com/](https://evp.vehiclephysics.com/).

This repository holds **documentation sources only**, not the EVP product code or Unity package.

The site documents EVP 6. The previous MkDocs site and its content remain readable in the history at commit `c217d99`.

Authoring standards: `CODING_STANDARDS.md`.

## Toolchain

| Item | Detail |
|------|--------|
| Generator | [Zensical](https://zensical.org/), stock theme with EVP branding: wide logo in the header and the drawer, icon as favicon, custom primary and accent colors from the logo |
| Config | `zensical.toml` at repo root, settings under `[project]` |
| Python | 3.11 or later; packages pinned in `requirements.txt` |
| Navigation | `nav` in `zensical.toml`; tabs (`navigation.tabs`) that stay visible on scroll (`navigation.tabs.sticky`), sidebar sections (`navigation.sections`) and breadcrumbs (`navigation.path`). Pages hide a sidebar with `hide: [navigation]` or `hide: [toc]` in their front matter |
| Plugins | `search`, `glightbox` (click-to-zoom images), `redirects` (built-in) |
| Markdown extensions | `admonition`, `pymdownx.details`, `attr_list`, `def_list`, `md_in_html`, `tables`, `abbr`, `toc` with permalinks |
| Highlighting | `pymdownx.highlight` / `pymdownx.inlinehilite` (Pygments); fenced code uses `cs` for C#; `title="File.cs"` shows a file name |
| Diagrams | Mermaid, via the `mermaid` custom fence of `pymdownx.superfences` |
| Grid cards | `<div class="grid cards" markdown>`; needs only `attr_list` and `md_in_html`. Icons in cards would need `pymdownx.emoji`, not enabled |
| Custom CSS / JS | `docs/stylesheets/extra.css`, `docs/javascripts/extra.js` (`extra_css`, `extra_javascript`). The CSS defines the custom palette colors, the page backgrounds and the system UI fonts, tints the header, sizes the wide logo in the header and the drawer and hides the site name it spells, draws the tabs, the active tab underline and the search button in white on the header, hides the footer and leaves a 5rem space below the page content in its place, makes tables full width and compact with a shaded header row, keeps the empty width of the table of contents on pages that hide the navigation (Home), centers the Asset Store badge on Home (`evp-badge`), draws the social links as icons in the text color, the link color on hover (`evp-social`; `evp-social--center` centers the row on Home and leaves the same space below it as above it, under the badge), fits three cards per row on Shipped games (`evp-games`), and sizes video iframes full width at 16:9 (`evp-video`); the JS turns the header site name into a link to Home, opens links to other sites in a new window, and styles the search dialog, which renders in a shadow root: keyword matches are tinted yellow instead of colored and underlined, and the Filters button is hidden, as the site has no tags. The Demo page adds its run and fullscreen buttons here |
| Palette | Light and dark schemes, following the system preference, with a header toggle that cycles through system preference, light and dark. `primary` and `accent` are `custom`, set in `extra.css` from the logo colors: primary `#ce4428`, accent `#f26822`; softer page backgrounds than the stock ones, `#eae6e1` in the light scheme and `#1d1f25` in the dark one, with code blocks to match; links are `#b93d24` in the light scheme and `#f26822` in the dark one, both at least 4.5:1 contrast on the page background. The header is a translucent logo-red gradient (80 % opacity, the theme's blur behind it) with white text: `#d34528` in the light scheme, `#ce4428` in the dark one. Fonts are the system UI stacks, as on vehiclephysics.com (`font = false`, no Google Fonts) |
| Analytics | None |

**Build / serve:**

```bash
zensical serve
zensical build --clean --strict
```

`zensical serve` previews at `http://localhost:8000`. Output directory `site/` and the `.cache/` folder are gitignored.

**Link validation:** Zensical validates internal links and their anchors by default. A link to a missing page, or to a missing anchor in an existing page, is reported as an issue; `--strict` makes the build fail on it (verified on Zensical 0.1.8). Without `--strict` the build reports the issue and succeeds.

## Repository layout

```
zensical.toml           # Site config, nav, theme, plugins, extensions, redirects
CODING_STANDARDS.md     # Documentation authoring standards
docs/                   # All page content and images
  index.md              # Home, first tab
  about/                # About tab
  get-started/          # Get started tab
  guides/               # Guides tab: vehicles/, handling/, input/, camera/, effects/
  components/           # Components tab: index.md (overview) and one page per component
  scripting/            # Scripting tab: index.md (overview), basics pages, recipes/
  faq/                  # FAQ & Troubleshooting tab: index.md (FAQ), troubleshooting.md, ask.md
  assets/               # evp-icon.png (icon only: favicon); evp-logo.png (wide: header and drawer logo); asset-store-badge.png (Unity's official badge, linked from Home); social/ (X, Instagram, TikTok and LinkedIn icons, masks for `evp-social`)
  stylesheets/extra.css # Custom CSS
  javascripts/extra.js  # Custom JS
requirements.txt        # Pinned Python packages
Dockerfile              # Site build and static web server image
.dockerignore           # Limits the build context to the paths the Dockerfile copies
.github/workflows/      # docker.yml: image publishing
README.md               # Contributor note and build instructions
```

## Information architecture

Seven tabs, in this order: **Home**, **About**, **Get started**, **Guides**, **Components**, **Scripting**, **FAQ & Troubleshooting**. The layout was approved on ticket #58 (EVP issue tracker); Home joined the tabs on ticket #91.

| Tab | Sidebar |
|-----|---------|
| Home | None (`hide: [navigation]`) |
| About | Features, Live demo, Shipped games, EVP and VPP, Changelog, Support |
| Get started | Setup · First scenes · Tools |
| Guides | Vehicles · Handling · Input · Camera · Effects and surfaces |
| Components | Overview · Vehicle · Scene · Ground materials · Extra; one page per runtime component in `Assets/EVP6/Scripts` outside `Tools/` and `Editor/` |
| Scripting | Basics · Recipes |
| FAQ & Troubleshooting | FAQ, Troubleshooting, Ask a question |

- Home (`index.md`) is the first tab. The header logo also links to it; below 76.25 em, where the header shows the site name in place of the logo, the site name does.
- There are no separate API pages: each component page ends with an **API** section, and the Scripting pages link to it.
- The FAQ entry "Upgrading from EVP 5" has the anchor `faq/#upgrading-from-evp-5`. Home, Installation, Changelog and Troubleshooting link to it, and the edy.es upgrade notes redirect to it.
- The controls table is in `get-started/demo-scenes.md` › Controls. Other pages link to it; `about/demo.md` keeps its own copy for visitors.
- `/faq/` must keep resolving: the package readme links `https://evp.vehiclephysics.com/faq`.

## Content pipeline

- **All documentation pages are hand-written Markdown** under `docs/`.
- A page that isn't written yet is a stub: its H1 and an HTML comment holding its **brief** (type, summary, sources, visuals, reuse verdicts of the old content, the FAQ and Troubleshooting entries that link to it, and the API members of component pages). The brief is gathered from the approved layout. A page that is written loses its brief comment.
- Briefs are HTML comments: they don't render, aren't indexed by search, but remain in the published HTML source.
- An image that doesn't exist yet is a placeholder, an `!!! example "Image: …"` admonition; searching for `"Image:` under `docs/` lists them. No page has one now.
- The Play-mode images (Game view shots and their composites) are staged and built with the Editor scripts in `Assets/EVP6 Shots/Editor/` of the EVP development repository. `Assets/EVP6 Shots/README.md` there records how each one is taken.
- Complete C# samples and their scenes live in the EVP development repository, under `Assets/EVP6 Docs Samples/`. Pages show them verbatim.
- `about/changelog.md` is a verbatim copy of the package changelog (`Assets/EVP6/Edy's Vehicle Physics - Changelog.md` in the EVP development repository). It is updated on each package release.
- Zensical does not run MkDocs plugins and silently ignores the configuration of unsupported ones. Check the Zensical compatibility list before adding a plugin.

## Redirects

The `redirects` plugin maps the paths of the previous site to their new pages:

| Old path | New page |
|---|---|
| `/user-guide/getting-started/` | `/get-started/installation/` |
| `/user-guide/building-scenes/` | `/get-started/add-vehicle/` |
| `/user-guide/rigging-vehicles/` | `/guides/vehicles/create-vehicle/` |
| `/components/vehicle/` | `/components/vehicle-controller/` |
| `/components/camera/` | `/components/vehicle-camera-controller/` |
| `/components/ground-materials/` | `/components/ground-material-manager/` |
| `/components/other/` | `/components/` |

`/` and `/faq/` keep their paths. The edy.es redirects (user guide, features, upgrade notes) are WordPress 301s, outside this repository.

## Deployment

- `Dockerfile` has two stages: `python:3.15-slim` installs `requirements.txt` and runs `zensical build`; `lipanski/docker-static-website` serves `site/` with `busybox-httpd` on port 3001.
- `.dockerignore` admits only `requirements.txt`, `zensical.toml` and `docs`. Update it when the Dockerfile copies other paths.
- `.github/workflows/docker.yml` publishes `ghcr.io/<repository>` on pushes to `master`, `v*` tags and manual dispatch, tagged `latest` (default branch), `sha-<commit>` and the git tag.
- The host serves the `latest` image and polls the registry for new ones: a push to `master` goes live without further steps. The host setup is outside this repo.
- Edit and review on a `dev/<topic>` branch. Merge into `master` with `--no-ff` and push only when the change is ready to be published.

## Versioning and localization

- Single-language site (English).
- No versioned docs folders in-repo.

## Known gaps for agents

- EVP C# product source is **not** in this repository. It is in the EVP development repository, `D:\Vehicle Physics\Development\Edy's Vehicle Physics`; `Assets/EVP6/Scripts` is the authority for every claim.
