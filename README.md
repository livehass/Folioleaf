# Folioleaf (working name)

A quiet, paper-inspired Hugo portfolio theme built with HTML, CSS and a tiny optional JavaScript theme toggle. No npm or external assets required.

## Install

Requires Hugo 0.146.0+ (standard edition should suffice; verify with your installed version).

Copy this directory to `themes/folioleaf` in your Hugo site, or add the future published repository as a Git submodule. Set `theme = "folioleaf"` in `hugo.toml`. Use `exampleSite/hugo.toml` as a starting point. Add projects as Markdown files in `content/projects/`, then run `hugo server`.

To preview the bundled example from the theme root:

```sh
cd exampleSite
hugo server --themesDir ../..
```

The example assumes the theme root directory is named `folioleaf`. To build for production, run `hugo --minify` from your site root.

## Customize

Set `name`, `role`, `bio`, `location`, `avatar`, `avatarAlt`, `skills`, and `[[params.socials]]` in your site configuration. Unset optional fields to hide them. Place local avatar files in `static/`. The project list is generated from Markdown in `content/projects/`, ordered by `weight`. Set `description`, `stack`, `repository`, and `demo` in each project's front matter. Change CSS variables in `assets/css/main.css` to adjust colors and width. Set `showThemeToggle = false` to use system colors only; `showThemeCredit = false` to hide the footer credit.

English is the default interface language. Additional translations can be added under `i18n/`.

## Status

Initial prototype. Hugo build compatibility, accessibility audit, production screenshots and public repository metadata remain to be validated before the first release. The theme name and MIT license are proposals pending owner approval.

Visual inspiration: Evershibui and Hugo Paper. The theme implementation was written from scratch.
