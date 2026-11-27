# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal academic website for Mila Gorecki, built on the [al-folio](https://github.com/alshedivat/al-folio) Jekyll theme (v0.14.7). Deployed to GitHub Pages at https://milagorecki.github.io via the `gh-pages` branch.

## Development Commands

### Local development with Docker (recommended)
```bash
docker compose pull
docker compose up          # site at http://localhost:8080, live-reloads
```

### Local development without Docker
```bash
bundle install
bundle exec jekyll serve   # site at http://localhost:4000
```

### Production build
```bash
bundle exec jekyll build   # outputs to _site/
```

### Formatting
```bash
npx prettier --write .     # uses @shopify/prettier-plugin-liquid for .liquid files
```

## Architecture

This is a Jekyll static site. Key structural points:

- **`_config.yml`** — Central configuration: site metadata, Jekyll Scholar settings (author name matching, BibTeX filters), plugin list, feature flags, third-party library versions. Many site-wide behaviors are toggled here (dark mode, math, masonry, etc.). Comments explain each setting for easy maintenance.
- **`_bibliography/papers.bib`** — All publications in BibTeX format. Jekyll Scholar renders these. Special BibTeX fields (`selected`, `preview`, `abbr`, `pdf`, `code`, `blog`, etc.) control display behavior in `_layouts/bib.liquid`. The `keywords` field is used for filtering (e.g., `selected`, `preprint`, `conference`, `journal`, `thesis`).
- **`_pages/`** — Top-level pages (about, publications, news, 404). The about page (`about.md`) serves as the homepage (`permalink: /`).
- **`_data/`** — YAML data files:
  - `cv.yml` — CV content (education, experience, interests), rendered by `_layouts/cv.liquid`.
  - `coauthors.yml` — Maps coauthor last names to URLs; Jekyll Scholar auto-links them in publication lists.
  - `venues.yml` — Publication venue abbreviation badges (color + URL) used when bib entries have an `abbr` field.
  - `repositories.yml` — GitHub repos to display (currently empty; populate if adding a repositories page).
  - `socials.yml` — Social/contact links shown on the site.
  - `citations.yml` — Cached Google Scholar citation counts (auto-updated by `update-citations.yml` workflow).
- **`assets/json/resume.json`** — JSON Resume format CV, rendered by `_layouts/cv.liquid` as an alternative to `cv.yml`.
- **`assets/img/logo.svg`** — Site logo (purple MG initials), used as favicon and in the navbar.
- **`_plugins/`** — Custom Ruby plugins (Google Scholar citation fetching, InspireHEP citations, BibTeX field filtering, cache-busting).
- **`_layouts/`** and **`_includes/`** — Liquid templates. Layout inheritance: `default.liquid` → `about.liquid`, `page.liquid`, `post.liquid`, etc.
- **`_sass/`** — SCSS stylesheets, compiled by Jekyll.
- **`assets/`** — Static assets (images, JS, JSON). Images in `assets/img/` are auto-converted to responsive WebP by jekyll-imagemagick.

## Deployment

Pushes to `main` trigger `.github/workflows/deploy.yml`, which builds with Jekyll (Ruby 3.3.5, Python 3.13), purges unused CSS with PurgeCSS, and deploys to the `gh-pages` branch.

## Pre-commit hooks

Configured via `.pre-commit-config.yaml`: trailing whitespace, end-of-file fixer, YAML check, large file check.
