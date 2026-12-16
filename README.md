<p align="center">
  <a href="https://youricons-3af51.web.app">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://youricons-3af51.web.app/assets/logo-dk.svg" />
      <img src="https://youricons-3af51.web.app/assets/logo.svg" alt="youricons" width="280" />
    </picture>
  </a>
</p>

<p align="center">
  <b>Icons for web and apps.</b> An open-source icon library of SVG icons and icon fonts in 11 styles, with the stroke weight and corners you want, for React, Vue, Angular, React Native (Expo included), Android and iOS.
</p>

<p align="center"><b>English</b> · <a href="https://github.com/cirilojesus/youricons/blob/master/README.es.md">Español</a></p>

<p align="center">
  <a href="https://www.npmjs.com/package/youricons"><img src="https://img.shields.io/npm/v/youricons?color=E8078F&label=npm" alt="npm version" /></a>
  <a href="https://www.npmjs.com/package/youricons"><img src="https://img.shields.io/npm/dm/youricons?color=25264F&label=downloads" alt="downloads" /></a>
  <a href="https://github.com/cirilojesus/youricons/blob/master/LICENSE"><img src="https://img.shields.io/npm/l/youricons?color=25264F&label=license" alt="MIT license" /></a>
</p>

<p align="center">
  <a href="https://youricons-3af51.web.app"><b>Browse all icons</b></a> ·
  <a href="#which-package-do-i-need">What to install</a> ·
  <a href="#web">Web</a> ·
  <a href="#react-native">React Native</a> ·
  <a href="#android">Android</a> ·
  <a href="#ios">iOS</a> ·
  <a href="#troubleshooting">Help</a>
</p>

<p align="center">
  <a href="https://youricons-3af51.web.app"><img src="https://youricons-3af51.web.app/assets/readme/iconos.svg" alt="A few youricons icons" width="100%" /></a>
</p>

## Why youricons

- **Over 1,400 icons** in 44 categories, drawn on a 24×24 grid.
- **11 styles** for every icon: outline, solid, duotone, pixel, sketch, ink, bubble, shadow, 3d, neon and gradient.
- **Your choice of weight and corners**: five weights (or any number you like) and four corner types.
- **SVG or font**: the same icon looks identical as an `<svg>` or as `<i class="yi yi-home">`.
- **Works everywhere**: HTML, React, Vue, Angular, web components, React Native, Android and iOS.
- **Zero dependencies** and *tree-shakable*: import one icon and only that icon ships (about 5 KB gzipped).
- **Works offline**: all icons and fonts are bundled in the package; nothing is downloaded at runtime.
- **TypeScript types included**: your editor autocompletes icon names and options.
- **Community-made, too**: anyone can upload their own icon from the website.

<p align="center">
  <img src="https://youricons-3af51.web.app/assets/readme/estilos.svg" alt="One icon in all 11 styles" width="100%" />
</p>
<p align="center">
  <img src="https://youricons-3af51.web.app/assets/readme/ajustes.svg" alt="Weights and corners" width="100%" />
</p>

## Which package do I need

**`youricons`** is almost always all you need. The other two cover specific cases, so nobody downloads what they don't use.

| You'll use it in… | Install |
|---|---|
| React, Vue, Angular, HTML, web components | `npm i youricons` |
| React Native (as SVG, the usual choice) | `npm i youricons react-native-svg` |
| React Native (as a font) | `npm i youricons youricons-native` |
| Native Android (Kotlin, Jetpack Compose, XML) | [`youricons-native`](#android) |
| Native iOS (Swift, SwiftUI, UIKit) | [`youricons-native`](#ios) |
| Standalone `.svg` files (`<img>`, CSS masks, design) | `npm i youricons-svg` |

All three packages are always released together with the same version.

## Finding icons and their names

Search on **[the website](https://youricons-3af51.web.app)**: open an icon to see how it's written on each platform and
copy the code. All names are lowercase with hyphens (`arrow-left`), and each platform writes them
like this:

| Where | `home` | `arrow-left` |
|---|---|---|
| By name (`<YIcon>`, `<yi-icon>`, CSS) | `home` | `arrow-left` |
| CSS class | `yi-home` | `yi-arrow-left` |
| React / Vue component | `YiHome` | `YiArrowLeft` |
| JavaScript / Angular data | `yiHome` | `yiArrowLeft` |
| Android | `R.drawable.yi_home` · `YourIcons.HOME` | `R.drawable.yi_arrow_left` · `YourIcons.ARROW_LEFT` |
| iOS | `YourIcon.home` | `YourIcon.arrowLeft` |

## Options

The same on every platform (in HTML they're written with hyphens: `secondary-color`):

| Option | Values | Default |
|---|---|---|
| `variant` | `outline`, `solid`, `duotone`, `pixel`, `sketch`, `ink`, `bubble`, `shadow`, `3d`, `neon`, `gradient` | `outline` |
| `weight` | `thin`, `light`, `regular`, `bold`, `heavy` or a number (stroke width, `2` = normal) | `regular` |
| `corners` | `sharp`, `round`, `soft`, `rounder` (SVG only) | `round` |
| `size` | number in px or any CSS unit (`"1.5em"`) | `24` |
| `color` | any color | `currentColor` (the text color) |
| `secondaryColor`, `secondaryOpacity` | the second layer of duotone, shadow, neon and gradient | same as `color` |
| `title` (`label` in HTML) | text for screen readers | none (decorative) |

**Accessibility:** without a `title`, the icon is marked as decorative and screen readers skip it. If the
icon stands alone (for example, a button with no text), give it a `title`.

---

## Web

### No install (CDN)

```html
<!-- as a font -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/youricons/dist/css/youricons.css" />
<i class="yi yi-home"></i>

<!-- as SVG: defines <yi-icon> -->
<script src="https://cdn.jsdelivr.net/npm/youricons/dist/youricons.js"></script>
<yi-icon name="home" variant="duotone" color="#E8078F"></yi-icon>
```

In production, pin the version in the URL (`youricons@0.1.0`) so it doesn't change on its own.

### As a font

```js
import 'youricons/css';   // with Vite, webpack, Angular CLI… (or link dist/css/youricons.css)
```

```html
<i class="yi yi-home"></i>
<i class="yi yi-heart yi-solid" style="color: crimson; font-size: 32px"></i>
<i class="yi yi-rocket yi-duotone yi-bold"></i>
<span class="yi">home</span>   <!-- or by writing the name -->
```

| Classes | |
|---|---|
| Style | `yi-solid`, `yi-duotone`, `yi-pixel`, `yi-sketch`, `yi-ink`, `yi-bubble`, `yi-shadow`, `yi-3d`, `yi-neon`, `yi-gradient` |
| Weight | `yi-thin`, `yi-light`, `yi-bold`, `yi-heavy` |
| Size | `yi-xs`, `yi-sm`, `yi-lg`, `yi-2x`, `yi-3x`, `yi-4x`, `yi-5x`, `yi-fw` (fixed width) |
| Animation and rotation | `yi-spin`, `yi-pulse`, `yi-rotate-90`, `yi-rotate-180`, `yi-rotate-270`, `yi-flip-h`, `yi-flip-v` |

Size is the `font-size` and color is the text `color`. For duotone: `--yi-secondary-color` and
`--yi-secondary-opacity`. The browser only downloads the fonts for the styles and weights you use.

### As SVG

```html
<script type="module">import 'youricons/element';</script>

<yi-icon name="home"></yi-icon>
<yi-icon name="rocket" size="32" variant="bubble" weight="bold" corners="sharp" color="#E8078F" label="Launch"></yi-icon>
```

`<yi-icon>` is a web component: it works in plain HTML and in any framework. There's also a sprite
(`youricons/sprite`) and, from JavaScript, `toSvg()`:

```js
import { yiHome, toSvg } from 'youricons';

element.innerHTML = toSvg(yiHome, { size: 32, variant: 'bubble', color: '#E8078F', title: 'Home' });
```

### React

```jsx
import { YIcon, YiHome, YiFontIcon } from 'youricons/react';

<YIcon name="home" />                                   // by name
<YIcon name="heart" variant="solid" color="crimson" size={32} />
<YiHome weight="light" className="text-pink-600" />     // individual import: the lightest option
<YiFontIcon name="home" weight="bold" />                // as a font (requires import 'youricons/css')
```

Works in Next.js, Vite, Remix and any project with React 16.8 or later.

### Vue 3

```vue
<script setup>
import { YIcon, YiSearch } from 'youricons/vue';
</script>

<template>
  <YIcon name="home" :size="24" weight="bold" />
  <YiSearch size="1.5em" title="Search" />
</template>
```

To make it available app-wide without importing it in every component:

```js
import { YourIcons } from 'youricons/vue';
app.use(YourIcons);   // registers <YIcon> and <YiFontIcon>
```

### Angular (17+)

By name, with no setup:

```ts
import { YIconComponent } from 'youricons/angular';

@Component({
  imports: [YIconComponent],
  template: `<y-icon name="home" size="24" weight="bold" variant="solid" />`,
})
export class DemoComponent {}
```

To ship only the icons you use, import them one by one:

```ts
import { YiIconComponent, yiHome } from 'youricons/angular';

@Component({
  imports: [YiIconComponent],
  template: `<yi-icon [icon]="home" size="24" />`,
})
export class DemoComponent {
  home = yiHome;
}
```

Or register them once and use them by name with `<yi-icon name="home" />`:

```ts
// app.config.ts
import { provideYourIcons, yiHome, yiSearch } from 'youricons/angular';

export const appConfig = { providers: [provideYourIcons(yiHome, yiSearch)] };
```

As a font: add `"node_modules/youricons/dist/css/youricons.css"` to `styles` in `angular.json` and use
`<yi-font-icon name="home" />` or `<i class="yi yi-home"></i>`.

### Bundle size on the web

`<YIcon name="…">` (and `<y-icon>` in Angular) includes **all** icons so you can pick them by name at
runtime. It's convenient, but if bundle size matters, import each icon separately (`YiHome`, `yiHome`): only
the ones you use ship.

---

## React Native

### As SVG (recommended)

```bash
npm i youricons react-native-svg
cd ios && pod install   # iOS with React Native CLI only
```

```jsx
import { YIcon, YiHome } from 'youricons/react-native';

<YIcon name="home" size={24} color="#111" />
<YIcon name="rocket" variant="duotone" weight="bold" corners="soft" />
<YiHome size={32} />   // individual import
```

Works the same in Expo (`npx expo install react-native-svg`).

Coming from `@expo/vector-icons`? The [migration guide](https://github.com/cirilojesus/youricons/blob/master/docs/migrate-from-expo-vector-icons.md) has a table of equivalent
names (Feather, MaterialCommunityIcons, Ionicons…).

### As a font

Doesn't need `react-native-svg`, but you have to add the fonts to your app:

```bash
npm i youricons youricons-native
```

**React Native CLI:** create `react-native.config.js` at your app's root and link the fonts:

```js
module.exports = { assets: ['./node_modules/youricons-native/dist/fonts'] };
```

```bash
npx react-native-asset   # copies the fonts to Android and registers them on iOS
```

**Expo:** load the fonts you'll use (the name must be exactly this):

```jsx
import { useFonts } from 'expo-font';

const [ready] = useFonts({
  'YourIcons': require('youricons-native/dist/fonts/YourIcons.ttf'),              // outline
  'YourIcons-Bold': require('youricons-native/dist/fonts/YourIcons-Bold.ttf'),    // outline bold
  'YourIcons-Solid': require('youricons-native/dist/fonts/YourIcons-Solid.ttf'),  // solid and gradient
  'YourIcons-Duotone': require('youricons-native/dist/fonts/YourIcons-Duotone.ttf'), // duotone layer
});
```

Then:

```jsx
<YIcon name="home" size={24} mode="font" />
<YIcon name="heart" variant="solid" weight="bold" mode="font" />
```

| Font | For |
|---|---|
| `YourIcons`, `YourIcons-Thin`, `-Light`, `-Bold`, `-Heavy` | outline, shadow, neon (and the duotone base) |
| `YourIcons-Solid` (+ weights) | solid and gradient |
| `YourIcons-Pixel`, `-Sketch`, `-Ink`, `-Bubble` (+ weights) | those styles (bubble also for 3d) |
| `YourIcons-Duotone` | the second duotone layer |
| `YourIcons-Shine` | the highlight for bubble and 3d |

You can delete the fonts you don't use to make your app smaller. Corners only change in SVG mode.

---

## Android

For native Kotlin apps (Jetpack Compose or XML views). The files are in the `youricons-native` package;
if your project doesn't use npm, download it like this:

```bash
npm pack youricons-native        # downloads youricons-native-<version>.tgz
tar -xzf youricons-native-*.tgz  # extracts to package/dist/
```

**1. Copy the files** from `package/dist/android/` into your module (`app/src/main/`):

| File | Goes in | For |
|---|---|---|
| `res/drawable/yi_*.xml` | `res/drawable/` | icons as vector drawables (SVG). Copy only the ones you use |
| `dist/fonts/*.ttf` | `res/font/`, renamed to lowercase with `_` (see below) | icons as a font |
| `YourIcons.kt` | next to your Kotlin code | constants with each icon's character |
| `YourIconsCompose.kt` | next to your Kotlin code | `YiFontIcon` for Compose (optional) |

Copy the fonts with one command (Android only accepts lowercase and `_` in `res/font`):

```bash
npx youricons-android-fonts app/src/main/res/font          # with npm
node package/bin/android-fonts.mjs app/src/main/res/font    # with the extracted package
```

**2. In `YourIconsCompose.kt`**, add your app's `R` import below `package com.youricons` (for example,
`import com.example.myapp.R`), since it uses your `R.font`.

**3. Use them:**

```kotlin
// Compose, as a vector drawable
Icon(painterResource(R.drawable.yi_home), contentDescription = "Home")

// Compose, as a font (with styles and weights)
YiFontIcon(YourIcons.HOME, size = 24.sp)
YiFontIcon(YourIcons.HEART, variant = YiVariant.Solid, weight = YiWeight.Bold, color = Color.Red)
```

```xml
<!-- XML views -->
<ImageView
    android:layout_width="24dp"
    android:layout_height="24dp"
    android:src="@drawable/yi_home"
    app:tint="?attr/colorPrimary" />
```

---

## iOS

For native Swift apps (SwiftUI or UIKit). Download `youricons-native` the same way as on Android
(`npm pack youricons-native` and `tar -xzf youricons-native-*.tgz`).

**1. Drag into Xcode** (check *Copy items if needed* and your *target*):

| File | For |
|---|---|
| `package/dist/ios/YourIcons.xcassets` | icons as vector images (tintable) |
| `package/dist/fonts/*.ttf` | icons as a font (only the ones you use) |
| `package/dist/ios/YourIcons.swift` | the `YourIcon` enum, `YourIconView` and the fonts |

**2. Register the fonts** in `Info.plist`, under *Fonts provided by application* (`UIAppFonts`), using each
file's name: `YourIcons.ttf`, `YourIcons-Solid.ttf`…

**3. Use them:**

```swift
// SwiftUI, as an image
YourIcon.home.image
    .foregroundStyle(.blue)

// SwiftUI, as a font (with all 10 styles)
YourIconView(.home, size: 24)
YourIconView(.heart, size: 32, variant: .solid, weight: .bold, color: .pink)

// UIKit
label.font = .yourIcons(size: 24)
label.text = YourIcon.home.glyph
imageView.image = UIImage(named: YourIcon.home.assetName)
```

---

## Standalone SVG files

```bash
npm i youricons-svg
```

Every icon in all 11 styles (default weight and corners), at `youricons-svg/dist/<style>/<name>.svg`:

```html
<img src="node_modules/youricons-svg/dist/outline/home.svg" width="24" height="24" alt="" />
```

```css
/* as a mask: the icon takes the background color */
.icon-rocket {
  width: 24px; height: 24px; background: currentColor;
  -webkit-mask: url('youricons-svg/dist/duotone/rocket.svg') center / contain no-repeat;
          mask: url('youricons-svg/dist/duotone/rocket.svg') center / contain no-repeat;
}
```

They also work for design (Figma, Illustrator…): just drag them in. For a different weight or corners, use the
[website](https://youricons-3af51.web.app) (copy SVG button) or `toSvg()`.

---

## Community icons

Missing an icon? On [the website](https://youricons-3af51.web.app) you can **upload your own** as SVG, no account needed.
It's automatically adapted to all 11 styles, weights and corners and, once reviewed, appears in the gallery.

- **From then on** you can use it: its page has the code for each platform and downloads for its data
  (`.json`), a font kit (`.css`) or a `.ttf`:

  ```jsx
  import { YiIcon } from 'youricons/react';      // also in Vue, Angular and React Native
  import myIcon from './my-icon.json';

  <YiIcon icon={myIcon} variant="bubble" />
  ```

- **In the next release** it joins the package like any other icon: `<YIcon name="my-icon" />`, `yi-my-icon`…

## Troubleshooting

<details>
<summary><b>With the font I see a square or nothing instead of the icon</b></summary>

- **Web:** the CSS isn't loaded (`import 'youricons/css'` or the `<link>`), or the class is missing `yi` (`class="yi yi-home"`).
- **React Native CLI:** run `npx react-native-asset` and rebuild the app (`run-android` / `run-ios`):
  reloading isn't enough, because the font is bundled inside the app.
- **Expo:** the name in `useFonts` must be exactly `YourIcons`, `YourIcons-Solid`… and you must wait until
  `ready` is `true`.
- **iOS:** the font must be in the target (*Target Membership*) and in `UIAppFonts` in `Info.plist`.
</details>

<details>
<summary><b>React Native: "react-native-svg" not found</b></summary>

Install it (`npm i react-native-svg`, and on iOS `cd ios && pod install`) or use `mode="font"`.
</details>

<details>
<summary><b>Android: "Unresolved reference: R" in YourIconsCompose.kt</b></summary>

Add your app's `R` import below `package com.youricons`, for example `import com.example.myapp.R`.
</details>

<details>
<summary><b>My web bundle is too large</b></summary>

`<YIcon name="…">` includes every icon. Import each icon separately (`import { YiHome } from 'youricons/react'`).
</details>

<details>
<summary><b>Corners don't change</b></summary>

Corners (`corners`) only exist in SVG mode. As a font they're always rounded.
</details>

Anything else? Open an [issue](https://github.com/cirilojesus/youricons/issues) or message us with the
feedback button on the website.

## Contributing

Instructions for building the library and adding icons are in [CONTRIBUTING.md](https://github.com/cirilojesus/youricons/blob/master/CONTRIBUTING.md).

## License

[MIT](https://github.com/cirilojesus/youricons/blob/master/LICENSE): free to use in personal and commercial projects.
