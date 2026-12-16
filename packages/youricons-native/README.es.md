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
  Los iconos de <a href="https://www.npmjs.com/package/youricons">youricons</a> para <b>Android</b>, <b>iOS</b> y <b>React Native en modo fuente</b>.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/youricons-native"><img src="https://img.shields.io/npm/v/youricons-native?color=E8078F&label=npm" alt="versión en npm" /></a>
  <a href="https://github.com/cirilojesus/youricons/blob/master/LICENSE"><img src="https://img.shields.io/npm/l/youricons-native?color=25264F&label=licencia" alt="licencia MIT" /></a>
</p>

[English](https://github.com/cirilojesus/youricons/tree/master/packages/youricons-native) · **Español**


<p align="center">
  <img src="https://youricons-3af51.web.app/assets/readme/iconos.svg" alt="Algunos iconos de youricons" width="100%" />
</p>

## ¿Es este el paquete que necesitas?

| Vas a usarlo en… | Usa |
|---|---|
| Android nativo (Kotlin, Jetpack Compose, vistas XML) | **`youricons-native`** (este) |
| iOS nativo (Swift, SwiftUI, UIKit) | **`youricons-native`** (este) |
| React Native **como fuente** (`mode="font"`) | [`youricons`](https://www.npmjs.com/package/youricons) + **`youricons-native`** |
| React Native como SVG (lo normal) | solo [`youricons`](https://www.npmjs.com/package/youricons) + `react-native-svg` |
| Web, React, Vue, Angular | solo [`youricons`](https://www.npmjs.com/package/youricons) |

## Qué trae

```
dist/
├── fonts/                     32 fuentes TTF (iOS y React Native)
│   ├── YourIcons.ttf          outline
│   ├── YourIcons-Bold.ttf     outline con grosor bold (también -Thin, -Light, -Heavy)
│   ├── YourIcons-Solid*.ttf   solid (y gradient)
│   ├── YourIcons-Pixel*.ttf, -Sketch*, -Ink*, -Bubble*
│   ├── YourIcons-Duotone.ttf  segunda capa de duotone
│   └── YourIcons-Shine.ttf    brillo de bubble y 3d
├── android/
│   ├── res/drawable/yi_*.xml  un vector drawable por icono
│   ├── YourIcons.kt           constantes de cada icono (YourIcons.HOME)
│   └── YourIconsCompose.kt    YiFontIcon para Jetpack Compose (opcional)
└── ios/
    ├── YourIcons.xcassets     un SVG vectorial por icono (se puede colorear)
    └── YourIcons.swift        enum YourIcon, YourIconView y extensiones de Font/UIFont
```

No hace falta copiarlo todo: llévate solo los iconos y las fuentes que vayas a usar.

## Descargar

En un proyecto con npm (React Native):

```bash
npm i youricons-native
```

En un proyecto Android o iOS que no usa npm, descarga el paquete y descomprímelo:

```bash
npm pack youricons-native          # descarga youricons-native-<versión>.tgz
tar -xzf youricons-native-*.tgz    # los archivos quedan en package/dist/
```

También puedes bajar archivos sueltos desde el CDN, por ejemplo
`https://cdn.jsdelivr.net/npm/youricons-native/dist/fonts/YourIcons.ttf`.

---

## Android

**1. Copia los archivos** a tu módulo (`app/src/main/`):

| De `dist/android/` | A | Para |
|---|---|---|
| `res/drawable/yi_*.xml` | `res/drawable/` | iconos como imagen vectorial (copia solo los que uses) |
| `dist/fonts/*.ttf` | `res/font/`, con el nombre en minúsculas y `_` (ver abajo) | iconos como fuente |
| `YourIcons.kt` | junto a tu código Kotlin | constantes `YourIcons.HOME`… |
| `YourIconsCompose.kt` | junto a tu código Kotlin | `YiFontIcon` para Compose (opcional) |

Las fuentes se copian con un comando (Android solo acepta minúsculas y `_` en `res/font`):

```bash
npx youricons-android-fonts app/src/main/res/font          # con npm
node package/bin/android-fonts.mjs app/src/main/res/font    # con el paquete descomprimido
```

**2. En `YourIconsCompose.kt`** añade, debajo de `package com.youricons`, el import del `R` de tu app (por ejemplo
`import com.miempresa.miapp.R`). Lo necesita para encontrar las fuentes en `R.font`.

**3. Úsalos:**

```kotlin
// Jetpack Compose: imagen vectorial
Icon(painterResource(R.drawable.yi_home), contentDescription = "Inicio")

// Jetpack Compose: fuente, con estilos y grosores
YiFontIcon(YourIcons.HOME, size = 24.sp)
YiFontIcon(YourIcons.HEART, variant = YiVariant.Solid, weight = YiWeight.Bold, color = Color.Red)
```

```xml
<!-- Vistas XML -->
<ImageView
    android:layout_width="24dp"
    android:layout_height="24dp"
    android:src="@drawable/yi_home"
    app:tint="?attr/colorPrimary" />
```

Nombres: `home` → `R.drawable.yi_home` y `YourIcons.HOME`; `arrow-left` → `R.drawable.yi_arrow_left` y
`YourIcons.ARROW_LEFT`.

---

## iOS

**1. Arrastra a Xcode** (marca *Copy items if needed* y tu *target*):

| Archivo | Para |
|---|---|
| `dist/ios/YourIcons.xcassets` | iconos como imagen vectorial |
| `dist/fonts/*.ttf` | iconos como fuente (solo las que uses) |
| `dist/ios/YourIcons.swift` | `YourIcon`, `YourIconView` y las fuentes |

**2. Registra las fuentes** en el `Info.plist`, en *Fonts provided by application* (`UIAppFonts`), con el nombre de
cada archivo: `YourIcons.ttf`, `YourIcons-Solid.ttf`…

**3. Úsalos:**

```swift
// SwiftUI: imagen vectorial
YourIcon.home.image
    .foregroundStyle(.blue)

// SwiftUI: fuente, con los 10 estilos
YourIconView(.home, size: 24)
YourIconView(.heart, size: 32, variant: .solid, weight: .bold, color: .pink)

// UIKit
label.font = .yourIcons(size: 24)
label.text = YourIcon.home.glyph
imageView.image = UIImage(named: YourIcon.home.assetName)
```

Nombres: `home` → `YourIcon.home`; `arrow-left` → `YourIcon.arrowLeft`.

---

## React Native (modo fuente)

Para usar los iconos como SVG en React Native **no necesitas este paquete**: basta con `youricons` y
`react-native-svg`. Este paquete solo hace falta para `mode="font"`.

```bash
npm i youricons youricons-native
```

**React Native CLI:** crea `react-native.config.js` en la raíz de tu app:

```js
module.exports = { assets: ['./node_modules/youricons-native/dist/fonts'] };
```

```bash
npx react-native-asset   # copia las fuentes a Android y las registra en iOS
```

Después vuelve a compilar la app (`npx react-native run-android` o `run-ios`).

**Expo:** carga las fuentes que vayas a usar, con exactamente estos nombres:

```jsx
import { useFonts } from 'expo-font';

const [ready] = useFonts({
  'YourIcons': require('youricons-native/dist/fonts/YourIcons.ttf'),
  'YourIcons-Solid': require('youricons-native/dist/fonts/YourIcons-Solid.ttf'),
});
```

**Y úsalos:**

```jsx
import { YIcon } from 'youricons/react-native';

<YIcon name="home" size={24} mode="font" />
<YIcon name="heart" variant="solid" weight="bold" color="crimson" mode="font" />
```

| Estilo | Fuentes que necesita |
|---|---|
| outline, shadow, neon | `YourIcons` (y `-Thin`, `-Light`, `-Bold`, `-Heavy` si cambias el grosor) |
| solid, gradient | `YourIcons-Solid` (+ grosores) |
| duotone | `YourIcons` + `YourIcons-Duotone` |
| pixel, sketch, ink | `YourIcons-Pixel`, `YourIcons-Sketch`, `YourIcons-Ink` (+ grosores) |
| bubble, 3d | `YourIcons-Bubble` (+ grosores) + `YourIcons-Shine` |

## Problemas frecuentes

- **Sale un cuadrado o nada en vez del icono:** la fuente no está cargada. En React Native, ejecuta
  `npx react-native-asset` y vuelve a compilar (recargar no basta). En Expo, revisa que el nombre en `useFonts` sea
  exacto. En iOS, revisa que la fuente esté en el target y en `UIAppFonts`.
- **Android: «Unresolved reference: R»:** falta el import del `R` de tu app en `YourIconsCompose.kt` (paso 2).
- **Las esquinas no cambian:** como fuente los iconos tienen siempre las esquinas redondeadas. Para cambiarlas,
  usa los iconos como SVG con `youricons`.

---

<p align="center">
  <a href="https://youricons-3af51.web.app">Ver todos los iconos</a> ·
  <a href="https://www.npmjs.com/package/youricons">youricons</a> ·
  <a href="https://github.com/cirilojesus/youricons">GitHub</a> ·
  Licencia MIT
</p>
