# Continuous integration

Folioleaf uses GitHub Actions to validate the bundled example site on every push and pull request. Maintainers can also run the workflow manually from the Actions tab.

## Compatibility matrix

| Hugo version | Purpose |
| --- | --- |
| 0.158.0 | Minimum declared supported version |
| 0.171.1 | Development baseline |

The workflow uses the standard Hugo build on Ubuntu. Versions are fixed so that compiler updates do not silently change the test environment. Update the matrix deliberately when changing the supported versions.

## Checks

- Build the example site with minification and `--panicOnWarning`.
- Confirm that the home page, 404 page and project index are generated and non-empty.
- Confirm that at least one non-empty CSS asset is generated.

The jobs run independently, so a failure on one Hugo version does not cancel the other job. The workflow uses read-only repository permissions and does not deploy a website, modify the repository, or require custom secrets.

## Local validation

From the theme repository root in PowerShell:

```powershell
$themePath = Get-Item .
hugo --source exampleSite --themesDir $themePath.Parent.FullName --theme $themePath.Name --minify --panicOnWarning
```

From the theme repository root in Bash:

```bash
hugo --source exampleSite --themesDir "$(dirname "$PWD")" --theme "$(basename "$PWD")" --minify --panicOnWarning
```

## Troubleshooting

Open the failed workflow run in GitHub Actions, select the job for the affected Hugo version, and expand the failing step. Fix the underlying warning, build error, or missing output before publishing a release.

These checks are build smoke tests, not browser interaction tests, accessibility certification, Lighthouse audits, or a complete link checker. Passing this workflow does not guarantee compatibility with every Hugo version or site configuration.
