<p align="center">
  <a href="https://youricons-3af51.web.app">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://youricons-3af51.web.app/assets/logo-dk.svg" />
      <img src="https://youricons-3af51.web.app/assets/logo.svg" alt="youricons" width="280" />
    </picture>
  </a>
</p>

<p align="center">
  <b>Iconos para web y apps.</b> Como SVG o como fuente, en 11 estilos, con el grosor y las esquinas que quieras.
</p>

<p align="center"><a href="https://github.com/cirilojesus/youricons#readme">English</a> · <b>Español</b></p>

<p align="center">
  <a href="https://www.npmjs.com/package/youricons"><img src="https://img.shields.io/npm/v/youricons?color=E8078F&label=npm" alt="versión en npm" /></a>
  <a href="https://www.npmjs.com/package/youricons"><img src="https://img.shields.io/npm/dm/youricons?color=25264F&label=descargas" alt="descargas" /></a>
  <a href="https://github.com/cirilojesus/youricons/blob/master/LICENSE"><img src="https://img.shields.io/npm/l/youricons?color=25264F&label=licencia" alt="licencia MIT" /></a>
</p>

<p align="center">
  <a href="https://youricons-3af51.web.app"><b>Ver todos los iconos</b></a> ·
  <a href="#qué-paquete-necesito">Qué instalar</a> ·
  <a href="#web">Web</a> ·
  <a href="#react-native">React Native</a> ·
  <a href="#android">Android</a> ·
  <a href="#ios">iOS</a> ·
  <a href="#problemas-frecuentes">Ayuda</a>
</p>

<p align="center">
  <a href="https://youricons-3af51.web.app"><img src="https://youricons-3af51.web.app/assets/readme/iconos.svg" alt="Algunos iconos de youricons" width="100%" /></a>
</p>

## Por qué youricons

- **Más de 1.400 iconos** en 44 categorías, dibujados en una cuadrícula de 24×24.
- **11 estilos** para cada icono: outline, solid, duotone, pixel, sketch, ink, bubble, shadow, 3d, neon y gradient.
- **Grosor y esquinas a tu gusto**: cinco grosores (o el número que quieras) y cuatro tipos de esquina.
- **SVG o fuente**: el mismo icono se ve igual como `<svg>` o como `<i class="yi yi-home">`.
- **Para todo**: HTML, React, Vue, Angular, web components, React Native, Android e iOS.
- **Sin dependencias** y con *tree-shaking*: si importas un icono, solo viaja ese (unos 5 KB con gzip).
- **Funciona sin conexión**: todos los iconos y fuentes van dentro del paquete; no se descarga nada al usarlos.
- **Con tipos de TypeScript**: el editor te sugiere los nombres de los iconos y las opciones.
- **Hecho también por la comunidad**: cualquiera puede subir su icono desde la web.

<p align="center">
  <img src="https://youricons-3af51.web.app/assets/readme/estilos.svg" alt="Un icono en los 11 estilos" width="100%" />
</p>
<p align="center">
  <img src="https://youricons-3af51.web.app/assets/readme/ajustes.svg" alt="Grosores y esquinas" width="100%" />
</p>

## Qué paquete necesito

Casi siempre basta con **`youricons`**. Los otros dos son para casos concretos y así nadie descarga lo que no usa.

| Vas a usarlo en… | Instala |
|---|---|
| React, Vue, Angular, HTML, web components | `npm i youricons` |
| React Native (como SVG, lo normal) | `npm i youricons react-native-svg` |
| React Native (como fuente) | `npm i youricons youricons-native` |
| Android nativo (Kotlin, Jetpack Compose, XML) | [`youricons-native`](#android) |
| iOS nativo (Swift, SwiftUI, UIKit) | [`youricons-native`](#ios) |
| Archivos `.svg` sueltos (`<img>`, máscaras CSS, diseño) | `npm i youricons-svg` |

Los tres paquetes salen siempre juntos y con la misma versión.

## Buscar iconos y sus nombres

Busca en **[la web](https://youricons-3af51.web.app)**: al abrir un icono ves cómo se escribe en cada plataforma y
puedes copiar el código. Todos los nombres van en minúsculas y con guiones (`arrow-left`), y en cada plataforma
se escriben así:

| Dónde | `home` | `arrow-left` |
|---|---|---|
| Por nombre (`<YIcon>`, `<yi-icon>`, CSS) | `home` | `arrow-left` |
| Clase CSS | `yi-home` | `yi-arrow-left` |
| Componente React / Vue | `YiHome` | `YiArrowLeft` |
| Dato JavaScript / Angular | `yiHome` | `yiArrowLeft` |
| Android | `R.drawable.yi_home` · `YourIcons.HOME` | `R.drawable.yi_arrow_left` · `YourIcons.ARROW_LEFT` |
| iOS | `YourIcon.home` | `YourIcon.arrowLeft` |

## Opciones

Las mismas en todas las plataformas (en HTML se escriben con guiones: `secondary-color`):

| Opción | Valores | Por defecto |
|---|---|---|
| `variant` | `outline`, `solid`, `duotone`, `pixel`, `sketch`, `ink`, `bubble`, `shadow`, `3d`, `neon`, `gradient` | `outline` |
| `weight` | `thin`, `light`, `regular`, `bold`, `heavy` o un número (ancho del trazo, `2` = normal) | `regular` |
| `corners` | `sharp`, `round`, `soft`, `rounder` (solo en SVG) | `round` |
| `size` | número en px o cualquier medida CSS (`"1.5em"`) | `24` |
| `color` | cualquier color | `currentColor` (el color del texto) |
| `secondaryColor`, `secondaryOpacity` | la segunda capa de duotone, shadow, neon y gradient | el mismo color |
| `title` (`label` en HTML) | texto para lectores de pantalla | sin texto (decorativo) |

**Accesibilidad:** sin `title`, el icono se marca como decorativo y los lectores de pantalla lo ignoran. Si el
icono va solo (por ejemplo, un botón sin texto), ponle un `title`.

---

## Web

### Sin instalar nada (CDN)

```html
<!-- como fuente -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/youricons/dist/css/youricons.css" />
<i class="yi yi-home"></i>

<!-- como SVG: define <yi-icon> -->
<script src="https://cdn.jsdelivr.net/npm/youricons/dist/youricons.js"></script>
<yi-icon name="home" variant="duotone" color="#E8078F"></yi-icon>
```

En producción fija la versión en la URL (`youricons@0.1.0`) para que no cambie sola.

### Como fuente

```js
import 'youricons/css';   // con Vite, webpack, Angular CLI… (o enlaza dist/css/youricons.css)
```

```html
<i class="yi yi-home"></i>
<i class="yi yi-heart yi-solid" style="color: crimson; font-size: 32px"></i>
<i class="yi yi-rocket yi-duotone yi-bold"></i>
<span class="yi">home</span>   <!-- también escribiendo el nombre -->
```

| Clases | |
|---|---|
| Estilo | `yi-solid`, `yi-duotone`, `yi-pixel`, `yi-sketch`, `yi-ink`, `yi-bubble`, `yi-shadow`, `yi-3d`, `yi-neon`, `yi-gradient` |
| Grosor | `yi-thin`, `yi-light`, `yi-bold`, `yi-heavy` |
| Tamaño | `yi-xs`, `yi-sm`, `yi-lg`, `yi-2x`, `yi-3x`, `yi-4x`, `yi-5x`, `yi-fw` (ancho fijo) |
| Animación y giro | `yi-spin`, `yi-pulse`, `yi-rotate-90`, `yi-rotate-180`, `yi-rotate-270`, `yi-flip-h`, `yi-flip-v` |

El tamaño es el `font-size` y el color, el `color` del texto. Para duotone: `--yi-secondary-color` y
`--yi-secondary-opacity`. El navegador solo descarga las fuentes de los estilos y grosores que usas.

### Como SVG

```html
<script type="module">import 'youricons/element';</script>

<yi-icon name="home"></yi-icon>
<yi-icon name="rocket" size="32" variant="bubble" weight="bold" corners="sharp" color="#E8078F" label="Lanzar"></yi-icon>
```

`<yi-icon>` es un web component: funciona en HTML puro y en cualquier framework. También hay un sprite
(`youricons/sprite`) y, desde JavaScript, `toSvg()`:

```js
import { yiHome, toSvg } from 'youricons';

element.innerHTML = toSvg(yiHome, { size: 32, variant: 'bubble', color: '#E8078F', title: 'Inicio' });
```

### React

```jsx
import { YIcon, YiHome, YiFontIcon } from 'youricons/react';

<YIcon name="home" />                                   // por nombre
<YIcon name="heart" variant="solid" color="crimson" size={32} />
<YiHome weight="light" className="text-pink-600" />     // import individual: lo más ligero
<YiFontIcon name="home" weight="bold" />                // como fuente (necesita import 'youricons/css')
```

Funciona en Next.js, Vite, Remix y cualquier proyecto con React 16.8 o superior.

### Vue 3

```vue
<script setup>
import { YIcon, YiSearch } from 'youricons/vue';
</script>

<template>
  <YIcon name="home" :size="24" weight="bold" />
  <YiSearch size="1.5em" title="Buscar" />
</template>
```

Para tenerlo en toda la app sin importarlo en cada componente:

```js
import { YourIcons } from 'youricons/vue';
app.use(YourIcons);   // registra <YIcon> y <YiFontIcon>
```

### Angular (17+)

Por nombre, sin configurar nada:

```ts
import { YIconComponent } from 'youricons/angular';

@Component({
  imports: [YIconComponent],
  template: `<y-icon name="home" size="24" weight="bold" variant="solid" />`,
})
export class DemoComponent {}
```

Para que solo viajen los iconos que usas, impórtalos uno a uno:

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

O regístralos una vez y úsalos por nombre con `<yi-icon name="home" />`:

```ts
// app.config.ts
import { provideYourIcons, yiHome, yiSearch } from 'youricons/angular';

export const appConfig = { providers: [provideYourIcons(yiHome, yiSearch)] };
```

Como fuente: añade `"node_modules/youricons/dist/css/youricons.css"` a `styles` en `angular.json` y usa
`<yi-font-icon name="home" />` o `<i class="yi yi-home"></i>`.

### Peso en web

`<YIcon name="…">` (y `<y-icon>` en Angular) incluye **todos** los iconos para poder elegirlos por nombre en tiempo
de ejecución. Es cómodo, pero si te importa el peso, importa cada icono por separado (`YiHome`, `yiHome`): solo
viajan los que usas.

---

## React Native

### Como SVG (recomendado)

```bash
npm i youricons react-native-svg
cd ios && pod install   # solo en iOS con React Native CLI
```

```jsx
import { YIcon, YiHome } from 'youricons/react-native';

<YIcon name="home" size={24} color="#111" />
<YIcon name="rocket" variant="duotone" weight="bold" corners="soft" />
<YiHome size={32} />   // import individual
```

Funciona igual en Expo (`npx expo install react-native-svg`).

¿Vienes de `@expo/vector-icons`? La [guía de migración](https://github.com/cirilojesus/youricons/blob/master/docs/migrar-desde-expo-vector-icons.md) tiene la tabla de nombres
equivalentes (Feather, MaterialCommunityIcons, Ionicons…).

### Como fuente

No necesita `react-native-svg`, pero hay que añadir las fuentes a la app:

```bash
npm i youricons youricons-native
```

**React Native CLI:** crea `react-native.config.js` en la raíz de tu app y enlaza las fuentes:

```js
module.exports = { assets: ['./node_modules/youricons-native/dist/fonts'] };
```

```bash
npx react-native-asset   # copia las fuentes a Android y las registra en iOS
```

**Expo:** carga las fuentes que vayas a usar (el nombre tiene que ser exactamente este):

```jsx
import { useFonts } from 'expo-font';

const [ready] = useFonts({
  'YourIcons': require('youricons-native/dist/fonts/YourIcons.ttf'),              // outline
  'YourIcons-Bold': require('youricons-native/dist/fonts/YourIcons-Bold.ttf'),    // outline bold
  'YourIcons-Solid': require('youricons-native/dist/fonts/YourIcons-Solid.ttf'),  // solid y gradient
  'YourIcons-Duotone': require('youricons-native/dist/fonts/YourIcons-Duotone.ttf'), // capa de duotone
});
```

Y luego:

```jsx
<YIcon name="home" size={24} mode="font" />
<YIcon name="heart" variant="solid" weight="bold" mode="font" />
```

| Fuente | Para |
|---|---|
| `YourIcons`, `YourIcons-Thin`, `-Light`, `-Bold`, `-Heavy` | outline, shadow, neon (y la base de duotone) |
| `YourIcons-Solid` (+ grosores) | solid y gradient |
| `YourIcons-Pixel`, `-Sketch`, `-Ink`, `-Bubble` (+ grosores) | esos estilos (bubble también para 3d) |
| `YourIcons-Duotone` | la segunda capa de duotone |
| `YourIcons-Shine` | el brillo de bubble y 3d |

Puedes borrar las fuentes que no uses para que la app pese menos. Las esquinas solo cambian en modo SVG.

---

## Android

Para apps nativas en Kotlin (Jetpack Compose o vistas XML). Los archivos están en el paquete `youricons-native`;
si tu proyecto no usa npm, descárgalo así:

```bash
npm pack youricons-native        # descarga youricons-native-<versión>.tgz
tar -xzf youricons-native-*.tgz  # se descomprime en package/dist/
```

**1. Copia los archivos** de `package/dist/android/` a tu módulo (`app/src/main/`):

| Archivo | Dónde va | Para |
|---|---|---|
| `res/drawable/yi_*.xml` | `res/drawable/` | iconos como vector drawable (SVG). Copia solo los que uses |
| `dist/fonts/*.ttf` | `res/font/`, con el nombre en minúsculas y `_` (ver abajo) | iconos como fuente |
| `YourIcons.kt` | junto a tu código Kotlin | constantes con el carácter de cada icono |
| `YourIconsCompose.kt` | junto a tu código Kotlin | `YiFontIcon` para Compose (opcional) |

Las fuentes se copian con un comando (Android solo acepta minúsculas y `_` en `res/font`):

```bash
npx youricons-android-fonts app/src/main/res/font          # con npm
node package/bin/android-fonts.mjs app/src/main/res/font    # con el paquete descomprimido
```

**2. En `YourIconsCompose.kt`**, añade debajo de `package com.youricons` el import del `R` de tu app (por ejemplo,
`import com.miempresa.miapp.R`), porque usa tus `R.font`.

**3. Úsalos:**

```kotlin
// Compose, como vector drawable
Icon(painterResource(R.drawable.yi_home), contentDescription = "Inicio")

// Compose, como fuente (con estilos y grosores)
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

---

## iOS

Para apps nativas en Swift (SwiftUI o UIKit). Descarga `youricons-native` igual que en Android
(`npm pack youricons-native` y `tar -xzf youricons-native-*.tgz`).

**1. Arrastra a Xcode** (marca *Copy items if needed* y tu *target*):

| Archivo | Para |
|---|---|
| `package/dist/ios/YourIcons.xcassets` | iconos como imagen vectorial (se pueden colorear) |
| `package/dist/fonts/*.ttf` | iconos como fuente (solo las que uses) |
| `package/dist/ios/YourIcons.swift` | el enum `YourIcon`, `YourIconView` y las fuentes |

**2. Registra las fuentes** en el `Info.plist`, en *Fonts provided by application* (`UIAppFonts`), con el nombre de
cada archivo: `YourIcons.ttf`, `YourIcons-Solid.ttf`…

**3. Úsalos:**

```swift
// SwiftUI, como imagen
YourIcon.home.image
    .foregroundStyle(.blue)

// SwiftUI, como fuente (con los 10 estilos)
YourIconView(.home, size: 24)
YourIconView(.heart, size: 32, variant: .solid, weight: .bold, color: .pink)

// UIKit
label.font = .yourIcons(size: 24)
label.text = YourIcon.home.glyph
imageView.image = UIImage(named: YourIcon.home.assetName)
```

---

## Archivos SVG sueltos

```bash
npm i youricons-svg
```

Cada icono en sus 11 estilos (grosor y esquinas normales), en `youricons-svg/dist/<estilo>/<nombre>.svg`:

```html
<img src="node_modules/youricons-svg/dist/outline/home.svg" width="24" height="24" alt="" />
```

```css
/* como máscara: el icono toma el color de background */
.icono-cohete {
  width: 24px; height: 24px; background: currentColor;
  -webkit-mask: url('youricons-svg/dist/duotone/rocket.svg') center / contain no-repeat;
          mask: url('youricons-svg/dist/duotone/rocket.svg') center / contain no-repeat;
}
```

También sirven para diseñar (Figma, Illustrator…): arrástralos tal cual. Para otro grosor o esquinas, usa la
[web](https://youricons-3af51.web.app) (botón de copiar SVG) o `toSvg()`.

---

## Iconos de la comunidad

¿Te falta un icono? En [la web](https://youricons-3af51.web.app) puedes **subir el tuyo** en SVG, sin crear cuenta.
Se adapta solo a los 11 estilos, grosores y esquinas y, después de revisarlo, sale en la galería.

- **Desde ese momento** puedes usarlo: en su ficha tienes el código para cada plataforma y la descarga de sus datos
  (`.json`), de un kit de fuente (`.css`) o de un `.ttf`:

  ```jsx
  import { YiIcon } from 'youricons/react';      // también en Vue, Angular y React Native
  import miIcono from './mi-icono.json';

  <YiIcon icon={miIcono} variant="bubble" />
  ```

- **En la siguiente versión** entra en el paquete como uno más: `<YIcon name="mi-icono" />`, `yi-mi-icono`…

## Problemas frecuentes

<details>
<summary><b>Con la fuente veo un cuadrado o nada en vez del icono</b></summary>

- **Web:** falta cargar el CSS (`import 'youricons/css'` o el `<link>`), o la clase no lleva `yi` (`class="yi yi-home"`).
- **React Native CLI:** ejecuta `npx react-native-asset` y vuelve a compilar la app (`run-android` / `run-ios`):
  recargar no basta, porque la fuente va dentro de la app.
- **Expo:** el nombre en `useFonts` tiene que ser exactamente `YourIcons`, `YourIcons-Solid`… y debes esperar a
  que `ready` sea `true`.
- **iOS:** la fuente tiene que estar en el target (*Target Membership*) y en `UIAppFonts` del `Info.plist`.
</details>

<details>
<summary><b>React Native: «react-native-svg» no encontrado</b></summary>

Instálalo (`npm i react-native-svg`, y en iOS `cd ios && pod install`) o usa `mode="font"`.
</details>

<details>
<summary><b>Android: «Unresolved reference: R» en YourIconsCompose.kt</b></summary>

Añade debajo de `package com.youricons` el import del `R` de tu app, por ejemplo `import com.miempresa.miapp.R`.
</details>

<details>
<summary><b>Mi bundle web pesa mucho</b></summary>

`<YIcon name="…">` incluye todos los iconos. Importa cada icono por separado (`import { YiHome } from 'youricons/react'`).
</details>

<details>
<summary><b>Las esquinas no cambian</b></summary>

Las esquinas (`corners`) solo existen en modo SVG. Como fuente se ven siempre redondeadas.
</details>

¿Algo más? Abre un [issue](https://github.com/cirilojesus/youricons/issues) o escríbenos desde el botón de
sugerencias de la web.

## Contribuir

Las instrucciones para compilar la librería y añadir iconos están en [CONTRIBUTING.md](https://github.com/cirilojesus/youricons/blob/master/CONTRIBUTING.md).

## Licencia

[MIT](https://github.com/cirilojesus/youricons/blob/master/LICENSE): úsalos gratis en proyectos personales y comerciales.
