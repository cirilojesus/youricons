<p align="center">
  <a href="https://youricons-3af51.web.app">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://youricons-3af51.web.app/assets/logo-dk.svg" />
      <img src="https://youricons-3af51.web.app/assets/logo.svg" alt="youricons" width="240" />
    </picture>
  </a>
</p>

<h1 align="center">youricons-svg</h1>

<p align="center">
  The <a href="https://www.npmjs.com/package/youricons">youricons</a> icons as <b>standalone <code>.svg</code> files</b>, in all 11 styles.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/youricons-svg"><img src="https://img.shields.io/npm/v/youricons-svg?color=E8078F&label=npm" alt="npm version" /></a>
  <a href="https://github.com/cirilojesus/youricons/blob/master/LICENSE"><img src="https://img.shields.io/npm/l/youricons-svg?color=25264F&label=license" alt="MIT license" /></a>
</p>

**English** · [Español](https://github.com/cirilojesus/youricons/blob/master/packages/youricons-svg/README.es.md)

<p align="center">
  <img src="https://youricons-3af51.web.app/assets/readme/estilos.svg" alt="The 11 styles" width="100%" />
</p>

## Is this the package you need?

| You want to… | Use |
|---|---|
| Use an icon with `<img>`, as a CSS background or mask, or in Figma, Illustrator, Keynote… | **`youricons-svg`** (this one) |
| Use icons in React, Vue, Angular, React Native, HTML with `<yi-icon>` or as a font (`<i class="yi yi-home">`) | [`youricons`](https://www.npmjs.com/package/youricons) |
| Use icons in native Android or iOS | [`youricons-native`](https://www.npmjs.com/package/youricons-native) |

These files come with the default weight and corners. If you need a different weight or different corners, use
`youricons` or copy them from [the website](https://youricons-3af51.web.app), which lets you adjust them before copying.

## Installation

```bash
npm i youricons-svg
```

Or without installing anything, from the CDN:

```
https://cdn.jsdelivr.net/npm/youricons-svg/dist/outline/home.svg
```

## Where each icon lives

```
youricons-svg/dist/<style>/<name>.svg
```

| Style | Folder | Example |
|---|---|---|
| Outline | `outline` | `dist/outline/home.svg` |
| Solid | `solid` | `dist/solid/home.svg` |
| Duotone | `duotone` | `dist/duotone/home.svg` |
| Pixel art | `pixel` | `dist/pixel/home.svg` |
| Hand-drawn | `sketch` | `dist/sketch/home.svg` |
| Ink | `ink` | `dist/ink/home.svg` |
| Inflated | `bubble` | `dist/bubble/home.svg` |
| Shadow | `shadow` | `dist/shadow/home.svg` |
| 3D | `3d` | `dist/3d/home.svg` |
| Neon | `neon` | `dist/neon/home.svg` |
| Gradient | `gradient` | `dist/gradient/home.svg` |

Names are lowercase with hyphens (`arrow-left`, `shopping-cart`). Find them on
**[the website](https://youricons-3af51.web.app)**.

## How to use them

### With `<img>`

```html
<img src="node_modules/youricons-svg/dist/outline/home.svg" width="24" height="24" alt="Home" />
```

With `<img>` the icon renders **black** (the browser doesn't pass the text color to it). To choose the color, use the
CSS mask below or paste the SVG inline into your HTML.

### As a CSS mask (in any color you like)

```css
.icon-home {
  display: inline-block;
  width: 24px;
  height: 24px;
  background-color: currentColor;   /* the icon color: the text color, or whatever you set */
  -webkit-mask: url('youricons-svg/dist/outline/home.svg') center / contain no-repeat;
          mask: url('youricons-svg/dist/outline/home.svg') center / contain no-repeat;
}
```

```html
<span class="icon-home" style="color: #E8078F"></span>
```

### Inline in your HTML

Open the file, copy its contents and paste them into your HTML. That way it takes the text color (`currentColor`)
and you can resize it with `width` and `height`.

### With a bundler (Vite, webpack…)

```js
import homeUrl from 'youricons-svg/dist/outline/home.svg';

img.src = homeUrl;
```

### In design tools

Drag the files from `dist/<style>/` into Figma, Sketch, Illustrator, Keynote or PowerPoint.

---

<p align="center">
  <a href="https://youricons-3af51.web.app">Browse all icons</a> ·
  <a href="https://www.npmjs.com/package/youricons">youricons</a> ·
  <a href="https://github.com/cirilojesus/youricons">GitHub</a> ·
  MIT License
</p>
