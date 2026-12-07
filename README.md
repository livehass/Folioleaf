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

Create Markdown files under `content/projects/`. Use front matter fields `title`, `description`, `weight`, `stack`, `repository`, and `demo` to configure each project. The homepage orders projects by `weight`.

### Appearance

The CSS custom properties in `assets/css/main.css` control colors, typography, and content width. Set `showThemeToggle = false` to follow system colors without a manual toggle. English interface strings are stored in `i18n/en.toml`.

## Development status

Folioleaf is in early development. Build compatibility, accessibility, responsive layouts, performance, and official theme gallery assets will be validated before the first stable release.

Contributions and issue reports are welcome. Please keep source code readable and use English for documentation, commit messages, and pull requests.

## Inspiration

The visual direction is inspired by [Evershibui](https://github.com/9zxu/evershibui) and [Hugo Paper](https://github.com/nanxiaobei/hugo-paper). Folioleaf is an independent implementation designed for portfolios.

## License

MIT © Jorge Felipe. See [LICENSE](LICENSE).
