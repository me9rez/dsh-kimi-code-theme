[中文](README.md) | English

# dsh-kimi-code-theme

Kimi Code inspired palette for the DeepSeek Harness web GUI. Current version: 0.2.0.

The plugin stacks one theme token override layer over the active palette. It
supplies both a light and a dark value for every token, so the Appearance
setting keeps working:

- **Light** → Kimi Code light: white canvas, `#f5f5f5` secondary surface,
  `#f9fbfc` sidebar, KMBlue `#1783ff` accent, neutral near-black primary
  controls.
- **Dark** → Kimi Code dark: `#121212` canvas, `#1f1f1f` / `#292929` ladder,
  `#0d0d0d` sidebar, `#1a88ff` accent.

Covered token families: surfaces, borders, labels, status colors, controls,
cards/menus/tooltips/toasts, markdown and JSON colors, Shiki syntax colors
(GitHub light/dark ramp), diff bands, charts and illustration fills, sidebar,
composer/bubbles, scrollbars, and the corner radius scale (4 / 6 / 8 / 12 /
16 px). Text roles that DSH renders at 12 px are kept at roughly 4.5:1 rather
than Kimi's fainter alpha values.

A small geometry layer then applies Kimi proportions through DSH's stable
semantic data attributes (not build hashes):

- conversation column defaults to 760px on windows at least 1280px wide; the
  width handles still override it and persist the user's own value
- composer card: 32px superellipse corners, flush with the message column,
  2px closer to the window floor
- chat header: one quieter row instead of the 76px block
- 28px of air before each user turn

The blue text-selection wash ships with the same stylesheet. The 220px sidebar
default belongs to the separate `dsh-kimi-layout` plugin and is not included
here; without it the sidebar keeps DSH's stock width.

Fonts are deliberately untouched — `dsh-better-fonts` owns the type stack.

## Install

No clone needed. In DSH open **Plugins → Add plugin → Install third-party plugin**
and enter the Git spec directly:

```text
github:me9rez/dsh-kimi-code-theme
```

A full Git address works too, for example
`https://github.com/me9rez/dsh-kimi-code-theme`,
`git+https://github.com/me9rez/dsh-kimi-code-theme.git`, or
`git@github.com:me9rez/dsh-kimi-code-theme.git`.

An Agent can install it with `plugin_manager` `install_bundle`, passing any of
those specs as `target`. Refresh the Web page if the theme does not appear
immediately.

Disable or remove the plugin to return to the stock palette.

## License

MIT
