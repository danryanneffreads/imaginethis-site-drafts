# ImagineThis.Site architecture

- Keep Astro/Tailwind and all existing public URLs.
- Ordinary site pages use `src/layouts/Layout.astro`. Fictional concepts use `src/layouts/ConceptLayout.astro` directly or via a thin concept-specific layout. Unlisted previews use `PreviewLayout.astro` or `DemoLayout.astro`.
- `BaseLayout.astro` owns the document, metadata, skip link, and initial theme. Use named `head`, `header`, and `footer` slots and the default content slot. Never nest a second HTML document or main element.
- `ConceptBar.astro` is the sole universal concept identification strip, with a link back to ImagineThis.Site. Never remove the fictional-site notice. Unlisted is NOT access-controlled.
- `ThemeToggle.astro` is the only theme control. No extra theme button, theme script, or ImagineThis breadcrumb in local navigation. For genuinely light-only concepts, set `theme={false}`.
- Keep local headers, footers, styles, data and assets separate. Give each concept its own identity. Local navigation should work at mobile and desktop widths.
- Run `npm ci` and `npm run build`; review changed routes at narrow and wide widths in both supported themes. Verify one concept bar, at most one theme toggle, no duplicate header/footer, and an accessible return link. Preserve noindex policy and avoid real bookings/payments/submissions.
- Work in a separate branch or the drafts repo; deliberately promote vetted files. Do not deploy drafts automatically.

## Draft repository specifics

- This repository is deliberately not connected to Cloudflare. Keep it that way.
- Shared components mirror production; the draft BaseLayout references the draft SVG favicon. The current Common Room concept is light-only; do not pretend it supports dark mode. Its design tokens currently live in the draft global stylesheet. When promoting it, migrate those styles into a concept-specific stylesheet rather than replacing production global styles.
- Draft concept bars link to the live ImagineThis gallery. On promotion use the default relative return link.
