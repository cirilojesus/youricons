<p align="center">
  <a href="https://youricons-3af51.web.app">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://youricons-3af51.web.app/assets/logo-dk.svg" />
      <img src="https://youricons-3af51.web.app/assets/logo.svg" alt="youricons" width="240" />
    </picture>
  </a>
</p>

<h1 align="center">youricons-native</h1>

<p align="center">
  The <a href="https://www.npmjs.com/package/youricons">youricons</a> icons for <b>Android</b>, <b>iOS</b> and <b>React Native in font mode</b>.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/youricons-native"><img src="https://img.shields.io/npm/v/youricons-native?color=E8078F&label=npm" alt="npm version" /></a>
  <a href="https://github.com/cirilojesus/youricons/blob/master/LICENSE"><img src="https://img.shields.io/npm/l/youricons-native?color=25264F&label=license" alt="MIT license" /></a>
</p>

**English** · [Español](https://github.com/cirilojesus/youricons/blob/master/packages/youricons-native/README.es.md)

<p align="center">
  <img src="https://youricons-3af51.web.app/assets/readme/iconos.svg" alt="Some youricons icons" width="100%" />
</p>

## Is this the package you need?

| You'll use it in… | Use |
|---|---|
| Native Android (Kotlin, Jetpack Compose, XML views) | **`youricons-native`** (this one) |
| Native iOS (Swift, SwiftUI, UIKit) | **`youricons-native`** (this one) |
| React Native **as a font** (`mode="font"`) | [`youricons`](https://www.npmjs.com/package/youricons) + **`youricons-native`** |
| React Native as SVG (the usual way) | just [`youricons`](https://www.npmjs.com/package/youricons) + `react-native-svg` |
| Web, React, Vue, Angular | just [`youricons`](https://www.npmjs.com/package/youricons) |

## What's included

```
dist/
├── fonts/                     32 TTF fonts (iOS and React Native)
│   ├── YourIcons.ttf          outline
│   ├── YourIcons-Bold.ttf     outline with bold weight (also -Thin, -Light, -Heavy)
│   ├── YourIcons-Solid*.ttf   solid (and gradient)
│   ├── YourIcons-Pixel*.ttf, -Sketch*, -Ink*, -Bubble*
│   ├── YourIcons-Duotone.ttf  second duotone layer
│   └── YourIcons-Shine.ttf    highlight for bubble and 3d
├── android/
│   ├── res/drawable/yi_*.xml  one vector drawable per icon
│   ├── YourIcons.kt           constants for each icon (YourIcons.HOME)
│   └── YourIconsCompose.kt    YiFontIcon for Jetpack Compose (optional)
└── ios/
    ├── YourIcons.xcassets     one vector SVG per icon (tintable)
    └── YourIcons.swift        YourIcon enum, YourIconView and Font/UIFont extensions
```

You don't need to copy everything: take only the icons and fonts you'll actually use.

## Download

In an npm project (React Native):

```bash
npm i youricons-native
```

In an Android or iOS project that doesn't use npm, download the package and extract it:

```bash
npm pack youricons-native          # downloads youricons-native-<version>.tgz
tar -xzf youricons-native-*.tgz    # the files end up in package/dist/
```

You can also grab individual files from the CDN, for example
`https://cdn.jsdelivr.net/npm/youricons-native/dist/fonts/YourIcons.ttf`.

---

## Android

**1. Copy the files** into your module (`app/src/main/`):

| From `dist/android/` | To | For |
|---|---|---|
| `res/drawable/yi_*.xml` | `res/drawable/` | icons as vector images (copy only the ones you use) |
| `dist/fonts/*.ttf` | `res/font/`, renamed to lowercase with `_` (see below) | icons as a font |
| `YourIcons.kt` | next to your Kotlin code | `YourIcons.HOME`… constants |
| `YourIconsCompose.kt` | next to your Kotlin code | `YiFontIcon` for Compose (optional) |

Copy the fonts with a single command (Android only accepts lowercase letters and `_` in `res/font`):

```bash
npx youricons-android-fonts app/src/main/res/font          # with npm
node package/bin/android-fonts.mjs app/src/main/res/font    # with the extracted package
```

**2. In `YourIconsCompose.kt`**, below `package com.youricons`, add the import for your app's `R` (for example
`import com.example.myapp.R`). It needs it to find the fonts in `R.font`.

**3. Use them:**

```kotlin
// Jetpack Compose: vector image
Icon(painterResource(R.drawable.yi_home), contentDescription = "Home")

// Jetpack Compose: font, with styles and weights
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

Names: `home` → `R.drawable.yi_home` and `YourIcons.HOME`; `arrow-left` → `R.drawable.yi_arrow_left` and
`YourIcons.ARROW_LEFT`.

---

## iOS

**1. Drag into Xcode** (check *Copy items if needed* and your *target*):

| File | For |
|---|---|
| `dist/ios/YourIcons.xcassets` | icons as vector images |
| `dist/fonts/*.ttf` | icons as a font (only the ones you use) |
| `dist/ios/YourIcons.swift` | `YourIcon`, `YourIconView` and the fonts |

**2. Register the fonts** in `Info.plist`, under *Fonts provided by application* (`UIAppFonts`), using each file's
name: `YourIcons.ttf`, `YourIcons-Solid.ttf`…

**3. Use them:**

```swift
// SwiftUI: vector image
YourIcon.home.image
    .foregroundStyle(.blue)

// SwiftUI: font, with all 10 styles
YourIconView(.home, size: 24)
YourIconView(.heart, size: 32, variant: .solid, weight: .bold, color: .pink)

// UIKit
label.font = .yourIcons(size: 24)
label.text = YourIcon.home.glyph
imageView.image = UIImage(named: YourIcon.home.assetName)
```

Names: `home` → `YourIcon.home`; `arrow-left` → `YourIcon.arrowLeft`.

---

## React Native (font mode)

To use the icons as SVG in React Native **you don't need this package**: `youricons` and `react-native-svg` are
enough. This package is only needed for `mode="font"`.

```bash
npm i youricons youricons-native
```

**React Native CLI:** create `react-native.config.js` in your app's root:

```js
module.exports = { assets: ['./node_modules/youricons-native/dist/fonts'] };
```

```bash
npx react-native-asset   # copies the fonts to Android and registers them on iOS
```

Then rebuild the app (`npx react-native run-android` or `run-ios`).

**Expo:** load the fonts you'll use, with exactly these names:

```jsx
import { useFonts } from 'expo-font';

const [ready] = useFonts({
  'YourIcons': require('youricons-native/dist/fonts/YourIcons.ttf'),
  'YourIcons-Solid': require('youricons-native/dist/fonts/YourIcons-Solid.ttf'),
});
```

**And use them:**

```jsx
import { YIcon } from 'youricons/react-native';

<YIcon name="home" size={24} mode="font" />
<YIcon name="heart" variant="solid" weight="bold" color="crimson" mode="font" />
```

| Style | Fonts it needs |
|---|---|
| outline, shadow, neon | `YourIcons` (plus `-Thin`, `-Light`, `-Bold`, `-Heavy` if you change the weight) |
| solid, gradient | `YourIcons-Solid` (+ weights) |
| duotone | `YourIcons` + `YourIcons-Duotone` |
| pixel, sketch, ink | `YourIcons-Pixel`, `YourIcons-Sketch`, `YourIcons-Ink` (+ weights) |
| bubble, 3d | `YourIcons-Bubble` (+ weights) + `YourIcons-Shine` |

## Troubleshooting

- **A square or nothing shows up instead of the icon:** the font isn't loaded. In React Native, run
  `npx react-native-asset` and rebuild (reloading isn't enough). In Expo, check that the name in `useFonts` is
  exact. On iOS, check that the font is in the target and in `UIAppFonts`.
- **Android: "Unresolved reference: R":** the import for your app's `R` is missing in `YourIconsCompose.kt` (step 2).
- **The corners don't change:** as a font, icons always have rounded corners. To change them, use the icons as SVG
  with `youricons`.

---

<p align="center">
  <a href="https://youricons-3af51.web.app">Browse all icons</a> ·
  <a href="https://www.npmjs.com/package/youricons">youricons</a> ·
  <a href="https://github.com/cirilojesus/youricons">GitHub</a> ·
  MIT License
</p>
