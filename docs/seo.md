# SEO and social sharing

Folioleaf generates a page title, canonical URL, meta description (when available), Open Graph metadata, and X/Twitter card metadata. The custom 404 page is marked `noindex`.

## Site configuration

Add the following optional keys inside the existing `[params]` table in your site's `hugo.toml`. Do not create a second `[params]` table.

```toml
description = "A short description of your portfolio."
socialImage = "images/social.jpg"
socialImageAlt = "A preview of my portfolio."
```

The homepage uses its front matter description first, then the configured site description or profile bio. A regular page uses its front matter description first, then its generated summary, followed by the site description or bio. Other index pages use their description or the site fallback. Descriptions are converted to plain text and limited to approximately 160 characters.

The sharing image is optional. Place a real JPEG or PNG file at `static/images/social.jpg` before enabling the example path. A 1200 × 630 pixel image is a useful starting size. Use a path relative to `static/` without a leading slash, or a public absolute HTTPS URL. A page can override the default sharing image and its alternative text using `socialImage` and `socialImageAlt` in its front matter. Local paths are resolved against the site's base URL, not against a page bundle. No image metadata is emitted when no image is configured.

These settings affect link previews; they do not add an image to the visible page. Preview appearance and caching depend on the sharing platform.

## Production checklist

- Set `baseURL` to your real public site URL before deploying.
- Keep the site's title, bio, and project descriptions accurate.
- Check the generated HTML for unique titles, canonical URLs, and descriptions.
- Check that a configured sharing image is publicly accessible without authentication.
- Test a deployed page with LinkedIn Post Inspector and Lighthouse.
- Keep `sitemap.xml` and `robots.txt` accessible according to the site's Hugo configuration and hosting requirements. Hugo generates a sitemap by default unless disabled; `enableRobotsTXT = true` can enable its robots file in the site's top-level configuration.

## Performance

Folioleaf uses local system fonts, inline SVG icons, fingerprinted and minified CSS and JavaScript, and no runtime framework or third-party requests by default. The optional color preference script is intentionally loaded before the stylesheet to reduce incorrect-theme flashes. The SEO partial runs at build time and adds no client-side JavaScript. Use optimized, appropriately sized avatar and content images. Actual Lighthouse scores depend on site content, hosting, and test conditions.
