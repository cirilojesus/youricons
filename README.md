<p align="center">
  <a href="https://youricons-3af51.web.app">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/cirilojesus/youricons/master/brand/logo-dk.svg" />
      <img src="https://raw.githubusercontent.com/cirilojesus/youricons/master/brand/logo.svg" alt="youricons" width="280" />
    </picture>
  </a>
</p>

<p align="center"><b>2,515 icons in 11 styles</b>, as SVG or icon font, with the weight and corners you want.<br />React, Vue, Svelte, Angular, React Native, Expo and HTML, all with the same options.</p>

<p align="center"><b>English</b> · <a href="https://github.com/cirilojesus/youricons/blob/master/README.es.md">Español</a></p>

<p align="center"><a href="https://youricons-3af51.web.app"><b>Browse all icons</b></a> · <a href="https://github.com/cirilojesus/youricons/blob/master/MIGRATING.md">Coming from 0.1?</a></p>

<p align="center"><img src="https://raw.githubusercontent.com/cirilojesus/youricons/master/brand/estilos.svg" alt="outline, solid, duotone, pixel, sketch, ink, bubble, shadow, 3d, neon, gradient" width="100%" /></p>

## Install

```sh
npm i youricons                                      # web
npx expo install youricons react-native-svg          # Expo
npm i youricons react-native-svg && npx pod-install  # React Native without Expo
```

To use CSS only there is nothing to install: [one `<link>`](#css-only) is enough.

Minimum versions: React 18, Vue 3.5, Svelte 5.20 or Angular 22. Native Android and iOS (Kotlin, Swift) stay on version 0.1.

## Use

There are two ways, with the same options:

```jsx
import { YiHome, YIcon } from "youricons/react";

<YiHome size={24} color="red" weight="thin" />              // single icon: the lightest
<YIcon name="home" size={24} color="red" weight="thin" /> // by name: when the icon changes
```

| Where | Import | Single icon | By name |
|---|---|---|---|
| React | `youricons/react` | `<YiHome size={24} />` | `<YIcon name="home" size={24} />` |
| Vue | `youricons/vue` | `<YiHome :size="24" />` | `<YIcon name="home" :size="24" />` |
| Svelte | `youricons/svelte` | `<YiHome size={24} />` | `<YIcon name="home" size={24} />` |
| Angular | `youricons/angular` | `<YIcon [icon]="YiHome" [size]="24" />` | `<YIcon name="home" [size]="24" />` |
| React Native and Expo | `youricons/native` | `<YiHome size={24} />` | `<YIcon name="home" size={24} />` |
| HTML and others | `youricons/web` | – | `<your-icon name="home" size="24"></your-icon>` |
| HTML, CSS only | a `<link>`, nothing to install | – | `<i class="yi yi-home"></i>` |

A single icon's name starts with `Yi`, in capitals and without hyphens: `arrow-left` is `YiArrowLeft`. In Angular, keep it in the class: `readonly YiHome = YiHome`.

`size="24"`, in quotes, works the same everywhere. In HTML, `secondaryColor` is written `secondary-color`.

### CSS only

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/youricons-css/youricons.css" />

<i class="yi yi-home yi-heavy"></i>

<!-- or by writing its name -->
<span class="yi yi-heavy">home</span>
```

The ready-made fonts live in another package, `youricons-css`, so that `youricons` stays light. You don't need to install it: the CDN serves it. In an npm project, `import "youricons/css"` does the same as the `<link>`. Both need internet: if you'd rather not depend on a CDN, install `youricons-css` and use `import "youricons-css"`, or copy its files to your site.

- In production, pin the version in the link so it doesn't change on its own: `youricons-css@0.2.0`.
- Style, weight and animation are classes: `yi-solid`, `yi-thin`, `yi-spin`. Size is the `font-size` and color is the `color`.
- There are also classes for size (`yi-xs`, `yi-sm`, `yi-lg`, `yi-2x` to `yi-5x`), fixed width (`yi-fw`) and rotation (`yi-rotate-90`, `yi-rotate-180`, `yi-rotate-270`, `yi-flip-h`, `yi-flip-v`).
- The second color goes in `style="--yi-secondary: hotpink; --yi-secondary-opacity: 1"`. For `gradient`, also add the `yi-two-colors` class.
- Writing the name works with `outline`, `solid`, `pixel`, `sketch` and `ink`. The other styles have a drawing behind and need the icon's class. Written this way, `sketch` shows one pencil stroke instead of two.
- The CSS is 30 KB (gzip) and each font has all 2,515 icons: about 220 KB for the regular one. Only the ones the page uses are downloaded. For much smaller fonts, or other corners, create your own with `npx youricons`.

#### In your own classes

With the font, after loading the one from `npx youricons` or the `<link>` above. Each icon's code is on the website, in the "Your CSS" tab:

```css
.my-button::before {
  content: "\e08a";
  font: 400 24px/1 "youricons"; /* or "youricons-solid", "youricons-pixel", "youricons-sketch", "youricons-ink" */
}
```

In SCSS, by name. A misspelled name fails at compile time. With Vite it works as is; with the `sass` command, write `pkg:youricons/scss` and add `--pkg-importer=node`:

```scss
@use "sass:map";
@use "youricons/scss" as yi;

.my-button::before { @include yi.icon("home", $variant: "solid", $weight: "heavy"); }
.my-link::before { content: map.get(yi.$icons, "home"); font-family: yi.$family; }
```

As a mask, without fonts. The color is the background's:

```css
.my-icon {
  width: 24px;
  height: 24px;
  background: currentColor;
  mask: url("youricons/svg/home.svg") center / contain no-repeat;
}
```

The files are the regular outline. For another style, the website copies the mask with the drawing inside.

### A drawing that isn't in the library

`icon` takes the drawing instead of the name. It's what the website copies for community icons that haven't reached the library yet, and it works with every style, as SVG only:

```jsx
const cupIcon = "iM10 2v3fM4 8h13v9H4Z";

<YIcon icon={cupIcon} size={24} variant="3d" />
```

In HTML it's `<your-icon icon="…">`, and without a component, `createSvg(cupIcon, { size: 24 })` from `youricons`.

## Options

| Option | Values | Default |
|---|---|---|
| `size` | number or text | `24` |
| `color` | any color | the text color (black in React Native) |
| `variant` | `outline`, `solid`, `duotone`, `pixel`, `sketch`, `ink`, `bubble`, `shadow`, `3d`, `neon`, `gradient` | `outline` |
| `secondaryColor` | any color; used by `duotone`, `shadow`, `3d`, `neon` and `gradient` | derived from `color` |
| `weight` | `thin`, `light`, `regular`, `bold`, `heavy` or a number | `regular` |
| `corners` | `sharp`, `round`, `soft`, `rounder` | `round` |
| `rotate` | degrees: `90` | `0` |
| `flip` | `horizontal`, `vertical`, `both` | – |
| `animate` | `spin`, `pulse`, `bounce`, `shake`, `draw` | – |
| `title` | what screen readers say | without it, they skip the icon |
| `mode` | `svg`, `font` | `svg` |

`draw` draws the icon once; in filled styles and in the font it is revealed from side to side. The other animations repeat. None of them move if the system asks for reduced motion.

## As a font

The package has no fonts inside. There are two ways to get them:

- **Without running anything, on the web:** `import "youricons/css"`, and `mode="font"` just works. They load from a CDN: it needs internet.
- **With one command:** it creates them with only the icons and styles your project uses. They are much smaller, and work offline and in React Native.

```sh
npx youricons          # looks in src, or in the current folder
npx youricons --help   # folders, and icons or styles added by hand
```

It writes the `youricons` folder, which you import once: `import "./youricons/font.css"` on the web or `import "./youricons"` in React Native. Then, `<YIcon name="home" mode="font" />`.

- Run it again when you use a new icon or style.
- It looks for names written in your code. If you build one, like `` `arrow-${side}` ``, add it with `--icons arrow-left,arrow-right`.
- There is one file per style, weight and corner, and the browser only downloads the ones the page uses.
- With `secondaryColor`, `3d` on the web and `gradient` in React Native are drawn as SVG. In React Native, so is anything missing from the fonts, with a warning in the console.
- A numeric `weight` uses the closest named weight.
- Single icons are always SVG.
- It also works without a component: `<i class="yi yi-home yi-duotone yi-thin yi-soft"></i>`.

### In React Native

The command and the code are the same with or without Expo:

- **With Expo** there is nothing else to do: the fonts load when the app opens.
- **Without Expo** they go inside the app. Include them and rebuild it; repeat when they change:

  ```sh
  npx react-native-asset -a ./youricons/fonts
  ```

## What a page downloads

| What | Size (gzip) | When |
|---|---|---|
| A single icon | 1.5 KB, and about 0.04 KB for each one more | always |
| `YIcon` | 4.7 KB | always |
| An icon by name | about 0.5 KB | when it appears |
| Style engine | 7.2 KB, once | with a `variant` other than `outline`, with `soft` or `rounder` `corners`, or with a filled icon, like the logos |

Whatever downloads on appearing keeps its space reserved meanwhile. To have the styles from the start, `import "youricons/variants"`. When rendering on a server, the HTML already comes with every icon drawn.

### Offline

Once the package is installed, nothing comes from an external server, except the ready-made fonts of `youricons/css`. Single icons go inside your code; what downloads on appearing comes from your own site. If it fails, it tries again when the connection is back.

To have everything work offline from the start, for example in a PWA, Electron or Capacitor, import this once. It adds about 150 KB (gzip) with every icon, style and animation:

```js
import "youricons/offline";
```

In React Native and Expo everything goes inside the app and nothing is downloaded.

## Contributing

You can upload your own icon from [the website](https://youricons-3af51.web.app). To work on the code, see [CONTRIBUTING.md](https://github.com/cirilojesus/youricons/blob/master/CONTRIBUTING.md) (in Spanish).

## More from the same author

- **[easynat](https://easynat.web.app)**: React Native components for iOS, Android and web.
- **[Fastle](https://fastle-ui.web.app)**: web components for React, Vue, Angular, Svelte and HTML.

## License

[MIT](https://github.com/cirilojesus/youricons/blob/master/LICENSE)
