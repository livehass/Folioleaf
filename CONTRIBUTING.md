# Contributing to Folioleaf

Thank you for helping improve Folioleaf. The theme values simplicity, readability, accessibility, and minimal dependencies.

## Getting started

1. Fork the repository and clone your fork.
2. Install Hugo 0.158.0 or newer (standard edition is sufficient) and Git.
3. Create a focused branch from `main`.
4. Preview the bundled example site.

PowerShell, from the repository root:

```powershell
$themePath = Get-Item .
hugo server --source exampleSite --themesDir $themePath.Parent.FullName --theme $themePath.Name
```

Bash, from the repository root:

```sh
hugo server --source exampleSite --themesDir "$(dirname "$PWD")" --theme "$(basename "$PWD")"
```

## Development guidelines

- Use English for code comments, documentation, issues, and pull requests.
- Use four spaces for indentation and keep source files readable and unminified.
- Prefer semantic HTML, CSS custom properties, and small reusable Go templates.
- Avoid new runtime dependencies unless they provide a clear benefit.
- Preserve the light and dark palettes and the portfolio-first layout.
- Keep personal data out of the reusable theme and use fictional example content.
- Document changes to public configuration parameters.
- Keep commits focused, using prefixes such as `feat:`, `fix:`, `docs:`, `style:`, and `ci:`.

## Before opening a pull request

Run the production build from the repository root (PowerShell):

```powershell
$themePath = Get-Item .
hugo --source exampleSite --themesDir $themePath.Parent.FullName --theme $themePath.Name --minify --panicOnWarning
```

For visual or behavioral changes, check the homepage, project archive, project detail pages, mobile layouts, keyboard navigation, and both color modes. Include screenshots when relevant. Do not commit generated `public/` files.

Open a pull request with a concise summary, testing details, and any known limitations. The Hugo CI workflow checks supported versions automatically.

## License

By contributing, you agree that your contributions will be distributed under the project's [MIT license](LICENSE).
