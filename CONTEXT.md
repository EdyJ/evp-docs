# CONTEXT.md — Edy's Vehicle Physics Documentation

## Purpose

Hand-written documentation site for **Edy's Vehicle Physics (EVP)**: an easy to use vehicle physics package for Unity. Published at [https://evp.vehiclephysics.com/](https://evp.vehiclephysics.com/).

This repository holds **documentation sources only**, not the EVP product code or Unity package.

The site is being rewritten for EVP 6. The home page is a placeholder until the pages are written. The previous MkDocs site and its content remain readable in the history at commit `c217d99`.

## Toolchain

| Item | Detail |
|------|--------|
| Generator | [Zensical](https://zensical.org/), stock theme with EVP branding (logo, favicon, deep orange palette) || Config | `zensical.toml` at repo root, settings under `[project]` |
| Python | 3.11 or later; packages pinned in `requirements.txt` |
| Navigation | `nav` in `zensical.toml`; tabs (`navigation.tabs`) plus sidebar sections (`navigation.sections`) |
| Plugins | `search`, `glightbox` (click-to-zoom images) |
| Markdown extensions | `admonition`, `pymdownx.details`, `attr_list`, `md_in_html`, `tables`, `abbr`, `toc` with permalinks |
| Highlighting | `pymdownx.highlight` / `pymdownx.inlinehilite` (Pygments); fenced code uses `cs` for C# |
| Diagrams | Mermaid, via the `mermaid` custom fence of `pymdownx.superfences` |
| Palette | Light and dark schemes, following the system preference, with a header toggle |
| Analytics | None |

**Build / serve:**

```bash
zensical serve
zensical build --clean
```

`zensical serve` previews at `http://localhost:8000`. Output directory `site/` and the `.cache/` folder are gitignored.

## Repository layout

```
zensical.toml           # Site config, nav, theme, plugins, extensions
docs/                   # All page content and images
  index.md              # Home
  assets/               # evp-icon.png (icon only: header logo, favicon); evp-logo.png (wide, not yet used)
requirements.txt        # Pinned Python packages
Dockerfile              # Site build and static web server image
.dockerignore           # Limits the build context to the paths the Dockerfile copies
.github/workflows/      # docker.yml: image publishing
README.md               # Contributor note and build instructions
```

## Content pipeline

- **All documentation pages are hand-written Markdown** under `docs/`.
- No API extraction from C# sources in this repo.
- Images are static files under `docs/`.
- Zensical does not run MkDocs plugins and silently ignores the configuration of unsupported ones. Check the Zensical compatibility list before adding a plugin.

## Deployment

- `Dockerfile` has two stages: `python:3.15-slim` installs `requirements.txt` and runs `zensical build`; `lipanski/docker-static-website` serves `site/` with `busybox-httpd` on port 3001.
- `.dockerignore` admits only `requirements.txt`, `zensical.toml` and `docs`. Update it when the Dockerfile copies other paths.
- `.github/workflows/docker.yml` publishes `ghcr.io/<repository>` on pushes to `master`, `v*` tags and manual dispatch, tagged `latest` (default branch), `sha-<commit>` and the git tag.
- Deploying that image to the host is outside this repo.

## Versioning and localization

- Single-language site (English).
- No versioned docs folders in-repo.

## Known gaps for agents

- EVP C# product source is **not** in this repository; code samples in docs are illustrative snippets only.
