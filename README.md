<div align="center">
<<<<<<< HEAD
    <img src="images/folioleaf-banner.svg" alt="Folioleaf — Less noise. More substance." width="60%">

<p>A quiet, paper-inspired Hugo theme for minimal personal portfolios.</p>

# <p>

    <img src="images/folioleaf-banner.svg" alt="Folioleaf — Less noise. More substance." width="100%">
    <p>A quiet, paper-inspired Hugo theme for minimal personal portfolios.</p>
    <p>

> > > > > > > 6bb0a41 (feat: enhance profile and social links)

        <a href="https://gohugo.io/">Hugo</a> ·
        <a href="https://github.com/livehass/Folioleaf/issues">Issues</a> ·
        <a href="https://github.com/livehass/Folioleaf/releases">Releases</a>
    </p>

</div>

[![Hugo CI](https://github.com/livehass/Folioleaf/actions/workflows/ci.yml/badge.svg)](https://github.com/livehass/Folioleaf/actions/workflows/ci.yml)

Built with semantic HTML, CSS, Go templates, and a small optional JavaScript theme toggle.

## Features

- Minimal, paper-inspired design with serif headings and system fonts.
- Responsive profile, optional avatar, and configurable social links.
- Project showcase powered by Markdown and a compact technical skills section.
- System-aware light and dark mode with an optional manual toggle.
- No Node.js or external assets required to build the site.
- Optional linked Hugo and Folioleaf credits.

## Requirements

Hugo 0.158.0 or newer. The standard edition is sufficient for the current implementation. Git is required for the submodule installation below.

## Installation

From the root of an existing Hugo site initialized as a Git repository:

```sh
git submodule add https://github.com/livehass/Folioleaf.git themes/folioleaf
```

Set the theme in your site's `hugo.toml`:

```toml
theme = "folioleaf"
```

Copy the configuration from `exampleSite/hugo.toml` as a starting point, replace the example base URL and profile details, and add your own Markdown projects to `content/projects/`. Run `hugo server` to preview the site and `hugo --minify` to build it.

## Development preview

Clone this repository and run the example site without creating a separate Hugo project.

PowerShell, from the repository root:

```powershell
$themePath = Get-Item .
hugo server --source exampleSite --themesDir $themePath.Parent.FullName --theme $themePath.Name
```

Bash, from the repository root:

```sh
hugo server --source exampleSite --themesDir "$(dirname "$PWD")" --theme "$(basename "$PWD")"
```

Open <http://localhost:1313/>. To validate a production build, replace `hugo server` with `hugo --minify --panicOnWarning` in the corresponding command.

## Configuration

Set the following values in your site's `[params]` table. See `exampleSite/hugo.toml` for a complete example.

<<<<<<< HEAD
<<<<<<< HEAD
| Parameter         | Purpose                                                      |
| ----------------- | ------------------------------------------------------------ |
| `name`            | Profile name; defaults to the site title.                    |
| `role`            | Professional title.                                          |
| `bio`             | Short introduction.                                          |
| `location`        | Optional location.                                           |
| `avatar`          | Optional image path, relative to `static/`, or an image URL. |
| `avatarAlt`       | Alternative text for the avatar.                             |
| `skills`          | List of technical skills.                                    |
| `description`     | Default metadata description.                                |
| `showThemeToggle` | Show the manual color scheme toggle (default: `true`).       |
| `showThemeCredit` | Show footer credits (default: `true`).                       |
=======
| Parameter | Purpose |
| --- | --- |
| `name` | Profile name; defaults to the site title. |
| `role` | Professional title. |
| `bio` | Short introduction. |
| `location` | Optional location. |
| `avatar` | Optional image path, relative to `static/`, or an image URL. |
| `avatarAlt` | Alternative text for the avatar. |
| `skills` | List of technical skills displayed horizontally. |
| `skillGroups` | Optional grouped input; valid groups are flattened into the horizontal skills list and take precedence over `skills`. |
| `projectLimit` | Maximum number of homepage projects; `0` or omitted shows all. |
| `description` | Default metadata description. |
| `showThemeToggle` | Show the manual color scheme toggle (default: `true`). |
| `showThemeCredit` | Show footer credits (default: `true`). |
>>>>>>> 8edf1f9 (feat: enhance project showcase and navigation)
=======
| Parameter         | Purpose                                                                                                               |
| ----------------- | --------------------------------------------------------------------------------------------------------------------- |
| `name`            | Profile name; defaults to the site title.                                                                             |
| `role`            | Professional title.                                                                                                   |
| `bio`             | Short introduction.                                                                                                   |
| `location`        | Optional location.                                                                                                    |
| `avatar`          | Optional image path, relative to `static/`, or an image URL.                                                          |
| `avatarAlt`       | Alternative text for the avatar.                                                                                      |
| `skills`          | List of technical skills displayed horizontally.                                                                      |
| `skillGroups`     | Optional grouped input; valid groups are flattened into the horizontal skills list and take precedence over `skills`. |
| `projectLimit`    | Maximum number of homepage projects; `0` or omitted shows all.                                                        |
| `description`     | Default metadata description.                                                                                         |
| `showThemeToggle` | Show the manual color scheme toggle (default: `true`).                                                                |
| `showThemeCredit` | Show footer credits (default: `true`).                                                                                |
>>>>>>> 5a0c564 (ci: add automated Hugo build validation)

### Profile and avatar

The profile is optional apart from its heading, which falls back to the site title. Omit the role, location, bio, avatar, or social entries to hide them. Place local avatar images in the site's `static/` directory and use a path without a leading slash, such as `images/profile.jpg`. An absolute HTTPS image URL is also supported; local files are recommended for privacy and reliability. Square images work best. Set `avatarAlt` when the image conveys meaningful information; leave it empty for a decorative image beside the profile name.

To try the included monogram in the example site, uncomment `avatar` and `avatarAlt` in `exampleSite/hugo.toml`.

### Social links

Add any number of `[[params.socials]]` entries after the `[params]` table in the site configuration. Each entry needs a non-empty `name` and `url`; incomplete entries are skipped. Links are displayed in configuration order and open in the current tab.

```toml
[[params.socials]]
    name = "GitHub"
    icon = "github"
    url = "https://github.com/"

[[params.socials]]
    name = "Email"
    icon = "email"
    url = "mailto:alex@example.org"
```

Available icon names are `github`, `linkedin`, `email`, `globe`, and `link`. Use `none` for a text-only link. Missing or unrecognized icon names use the generic link icon. Remove all social entries to hide the section. No external icon library or JavaScript is required.

### Projects

Create Markdown files under `content/projects/`. Each published file has its own project detail page. Use positive `weight` values to control the order; smaller values appear first. The title opens the detail page, while the arrow opens the repository, the demo if no repository is configured, or the detail page if neither is configured. Both external links appear on the detail page when provided.

```toml
+++
title = "My project"
description = "A concise description of the project."
weight = 10
stack = ["Go", "SQL"]
repository = "https://example.org/source"
demo = "https://example.org/demo"
draft = false
+++
```

The example URLs are placeholders; replace them with actual project URLs or omit them. Write the project details in Markdown below the front matter. To create a new draft, run `hugo new content projects/my-project.md` and set `draft = false` when it is ready.

Set `projectLimit = 3` under `[params]` to show only the first three projects on the homepage. A `View all` link appears when more projects are available. Omit this setting or use `0` to show all projects. The example site uses `2` to demonstrate the archive. The projects archive lists all published projects regardless of the limit. The homepage section is hidden if there are no published projects.

Optionally create `content/projects/_index.md` to customize the archive title and introduction.

### Technical skills

For a compact horizontal skills list, set `skills` under your existing `[params]` table:

```toml
skills = ["Go", "JavaScript", "SQL", "Git"]
```

If you prefer organizing your configuration into groups, add one or more `[[params.skillGroups]]` tables at the end of your site configuration:

```toml
[[params.skillGroups]]
    name = "Languages"
    items = ["Go", "JavaScript"]

[[params.skillGroups]]
    name = "Data and tools"
    items = ["SQL", "Git"]
```

Skills are always displayed as a horizontal, dot-separated list that wraps naturally on narrow screens. Valid groups (with a non-empty name and items list) are flattened in configuration order, without displaying category headings. If no valid groups exist, the `skills` list is used. Remove both settings to hide the skills section. No JavaScript or external icon library is required.

### Appearance

The CSS custom properties in `assets/css/main.css` control colors, typography, and content width. Set `showThemeToggle = false` to follow system colors without a manual toggle. English interface strings are stored in `i18n/en.toml`.

## Development status

Folioleaf is in early development. Build compatibility, accessibility, responsive layouts, performance, and official theme gallery assets will be validated before the first stable release.

Contributions and issue reports are welcome. Please keep source code readable and use English for documentation, commit messages, and pull requests.

## Inspiration

The visual direction is inspired by [Evershibui](https://github.com/9zxu/evershibui) and [Hugo Paper](https://github.com/nanxiaobei/hugo-paper). Folioleaf is an independent implementation designed for portfolios.

## License

MIT © Jorge Felipe. See [LICENSE](LICENSE).
