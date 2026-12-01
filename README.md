# youricons

[![npm](https://img.shields.io/npm/v/youricons?color=E8078F&label=npm)](https://www.npmjs.com/package/youricons)
[![licencia](https://img.shields.io/npm/l/youricons?color=25264F)](LICENSE)

**🌐 Web y buscador de iconos: [youricons-3af51.web.app](https://youricons-3af51.web.app)**: busca, prueba
los estilos, grosores y esquinas, copia el código para cada plataforma y sube tus propios iconos.

```bash
npm i youricons
```

Librería de iconos open source al estilo de Font Awesome, Material Icons o Bootstrap Icons.
Puedes usar cada icono **como fuente** (`font-family`, clases CSS o ligaduras) o **como SVG**, en **web**
(HTML, React, Vue, Angular), en **apps móviles** (React Native, Flutter, Android nativo, iOS nativo)
y en cualquier sitio que acepte SVG.

- **1492 iconos** en 43 categorías: interfaz, edición, flechas, diseño, texto, matemáticas, formas, personas,
  emoji, accesibilidad, comunicación, multimedia, música, dispositivos, conectividad, archivos, desarrollo,
  gráficos, comercio, finanzas, negocios, viajes, transporte, edificios, clima, naturaleza, animales, ciencia,
  espacio, comida, hogar, herramientas, ropa, objetos, salud, deportes, juegos, educación, seguridad,
  celebraciones, tiempo, redes sociales y logos. Un icono puede estar en varias categorías.
- **Iconos de la comunidad:** cualquiera puede subir su icono desde la web; un admin lo revisa y, si lo aprueba,
  sale al momento en la galería y entra al paquete en la siguiente versión (ver «Comunidad»).
- **Un solo paquete** (`npm i youricons`) y **sin dependencias**: React, Vue, Angular y React Native son
  dependencias opcionales que solo se usan si ya las tienes en tu proyecto.
- Cuadrícula de 24×24, trazo de 2px y esquinas redondeadas. Todos los iconos se convierten a **contornos rellenos**,
  así que la fuente y el SVG se ven exactamente igual.
- Tree-shakeable: si importas un icono en React, el bundle crece unos 1,3 KB (con todos los iconos serían ~240 KB).

## Lo esencial

```jsx
import { YIcon } from 'youricons/react';   // o youricons/vue, youricons/react-native

<YIcon name="home" />
<YIcon name="heart" variant="solid" color="crimson" />
<YIcon name="rocket" variant="duotone" weight="bold" corners="sharp" size={32} />
<YIcon name="search" weight={1.75} />          // grosor libre (ancho de trazo, 2 = normal)
<YIcon name="bell" mode="font" />              // como fuente en vez de SVG
```

| Prop | Valores |
|---|---|
| `variant` (estilo) | `outline` (por defecto), `solid`, `duotone`, `pixel`, `sketch`, `ink`, `bubble`, `shadow`, `3d`, `neon`, `gradient` |
| `weight` (grosor) | `thin`, `light`, `regular` (por defecto), `bold`, `heavy`, o un número |
| `corners` (esquinas) | `sharp` (afiladas), `round` (por defecto), `soft`, `rounder` |
| `color`, `size`, `title` | color (`currentColor` por defecto), tamaño, texto accesible |
| `secondaryColor`, `secondaryOpacity` | capa secundaria de duotone, shadow, neón y degradado |

- **Todos los iconos existen en los 11 estilos:**

  | Estilo | Aspecto |
  |---|---|
  | `outline` | contorno |
  | `solid` | formas cerradas rellenas con los detalles recortados; 54 iconos tienen además una versión rellena dibujada a mano. `name="heart-fill"` y `yi-heart-fill` siguen funcionando como alias de `heart` en solid |
  | `duotone` | contorno + silueta al 40% |
  | `pixel` | pixel-art en rejilla de 16×16: los grosores finos encogen el píxel y los gruesos usan líneas de 2 píxeles; con `corners`, cuadros, cuadros suaves o puntos tipo LED |
  | `sketch` | dibujado a mano: dobles trazos temblorosos (siempre igual, no aleatorio en cada render) |
  | `ink` | línea artística: trazo fino e irregular, con pausas de pluma y brillos dentro de las formas |
  | `bubble` | relleno inflado con un brillo arriba a la izquierda |
  | `shadow` | contorno con sombra extruida hacia abajo a la derecha (antes `depth`, que sigue funcionando) |
  | `3d` | shadow + bubble + gradient en uno, todo sutil: forma inflada con degradado, brillo y sombra extruida suave |
  | `neon` | contorno con halo luminoso (sin filtros, funciona en React Native) |
  | `gradient` | relleno con degradado (por defecto, del color a 45% de opacidad) |

- **El grosor y la redondez afectan a todos los iconos** (menos a los logos): los rellenos también engordan o
  adelgazan con el grosor, y las esquinas se redondean o afilan aunque estuvieran dibujadas con arcos. Los iconos
  sin esquinas (círculos, líneas sueltas) solo cambian con el grosor.
- Los iconos se guardan como **trazos vivos** y se dibujan al vuelo, así que estilo, grosor y redondez se
  combinan libremente sin multiplicar el tamaño de la librería. Los logos (`logos`) no cambian de grosor ni de
  redondez.
- **Modo fuente:** los 10 estilos y los 5 grosores también funcionan como fuente (`<i class="yi yi-home yi-sketch yi-bold">`).
  Hay 32 fuentes (el navegador solo descarga las que usas): outline, solid, pixel, sketch, ink y bubble en 5
  grosores, más las capas de duotone y del brillo de bubble. shadow, 3D, neón y degradado son efectos CSS (`text-shadow`,
  `background-clip: text`) sobre las fuentes outline/solid. La redondez de esquinas solo existe en SVG.
- `YIcon` incluye los datos de todos los iconos (~156 KB con gzip). Si quieres el bundle mínimo en web, importa
  cada icono por separado (`import { YiHome } from 'youricons/react'`, ~5 KB). En React Native da igual: Metro
  no hace tree-shaking.

## Instalación

```bash
npm i youricons
```

| Importación | Para qué sirve |
|---|---|
| `youricons` | Datos de los iconos y `toSvg()` |
| `youricons/css` | Fuente (font-family) y clases `yi yi-*` |
| `youricons/react` | Componentes React (`<YiHome />`) |
| `youricons/vue` | Componentes Vue 3 (`<YiHome />`) y plugin |
| `youricons/angular` | Componentes standalone de Angular (`<yi-icon>`) |
| `youricons/react-native` | Componentes para React Native en Android e iOS (SVG y fuente) |
| `youricons/element` | Web component `<yi-icon>` (HTML puro o cualquier framework) |
| `youricons/sprite` | Sprite SVG (outline) |

Paquetes aparte, para que cada proyecto instale solo lo que usa:

| Paquete | Para qué sirve |
|---|---|
| `youricons-svg` | SVG sueltos de los 11 estilos: `youricons-svg/dist/<estilo>/<nombre>.svg` |
| `youricons-native` | Fuentes TTF (iOS y React Native en modo fuente), Android (`dist/android`) e iOS (`dist/ios`) |

Para Flutter está el paquete de `packages/flutter` (`Icon(YourIcons.home)`).

---

## Web

### 1. Como fuente (font-family)

```html
<link rel="stylesheet" href="node_modules/youricons/dist/css/youricons.css" />

<i class="yi yi-home"></i>
<i class="yi yi-heart yi-solid" style="color: crimson; font-size: 32px"></i>

<!-- Como texto, igual que Material Icons (ligaduras) -->
<span class="yi">home</span>
<span class="yi">arrow-left</span>
```

Estilo: `yi-solid`, `yi-duotone`, `yi-pixel`, `yi-sketch`, `yi-ink`, `yi-bubble`, `yi-shadow`, `yi-3d`, `yi-neon`, `yi-gradient`. Grosor: `yi-thin`, `yi-light`, `yi-bold`, `yi-heavy` (o `font-weight: 100 | 300 | 400 | 600 | 800`).
El duotone admite `--yi-secondary-color` y `--yi-secondary-opacity`.

Clases de ayuda: `yi-xs`, `yi-sm`, `yi-lg`, `yi-2x` … `yi-5x`, `yi-fw` (ancho fijo), `yi-spin`, `yi-pulse`,
`yi-rotate-90|180|270`, `yi-flip-h`, `yi-flip-v`.

Con bundler (Vite, webpack, Angular CLI…): `import 'youricons/css';`

También puedes usar el carácter directamente: `font-family: 'YourIcons'` y el codepoint de
`youricons/glyphmap.json` (por ejemplo, `home` → `U+E0xx`).

### Desde tu propio CSS

```css
/* con la fuente (importa youricons/css): familias 'YourIcons', 'YourIcons Solid', 'YourIcons Pixel' */
.mi-boton::before { font-family: 'YourIcons'; content: '\e005'; font-weight: 600; }

/* como máscara SVG (sin fuentes; npm i youricons-svg): el color lo pone background; vale para los 11 estilos */
.mi-icono {
  width: 24px; height: 24px; background: currentColor;
  -webkit-mask: url('youricons-svg/dist/duotone/rocket.svg') center / contain no-repeat;
          mask: url('youricons-svg/dist/duotone/rocket.svg') center / contain no-repeat;
}
```

El codepoint de cada icono está en `youricons/glyphmap.json` y en la pestaña CSS de la galería.

### 2. Como SVG

```html
<!-- SVG suelto -->
<img src="node_modules/youricons-svg/dist/outline/home.svg" width="24" height="24" alt="" />

<!-- Sprite -->
<svg class="yi-svg"><use href="node_modules/youricons/dist/sprite/youricons.svg#yi-home"></use></svg>

<!-- Web component: funciona en HTML puro, Angular, Vue, Svelte… -->
<script type="module">import 'youricons/element';</script>
<yi-icon name="home" size="24" color="currentColor" label="Inicio"></yi-icon>

<!-- Sin bundler / CDN: define <yi-icon> y window.YourIcons -->
<script src="youricons/dist/youricons.js"></script>
```

Desde JavaScript:

```js
import { yiHome, toSvg } from 'youricons';
element.innerHTML = toSvg(yiHome, { size: 32, color: 'red', title: 'Inicio' });
```

### React

```jsx
import { YIcon, YiHome, YiFontIcon } from 'youricons/react';

<YIcon name="home" size={24} weight="light" />
<YIcon name={iconName} variant="solid" title="Favorito" />
<YiHome size="2em" className="text-red-500" />   {/* import individual: bundle mínimo */}
<YiFontIcon name="home" weight="bold" />         {/* modo fuente, requiere import 'youricons/css' */}
```

### Vue 3

```bash
npm i youricons
```

```vue
<script setup>
import { YIcon, YiSearch } from 'youricons/vue';
</script>

<template>
  <YIcon name="home" :size="24" weight="bold" />
  <YiSearch size="1.5em" title="Buscar" />
</template>
```

Registro global: `app.use(YourIcons)` (de `youricons/vue`) y usas `<YIcon name="home" />` en cualquier plantilla.

### Angular (17+)

```bash
npm i youricons
```

Lo más simple, por nombre y sin registrar nada:

```ts
import { YIconComponent } from 'youricons/angular';

@Component({
  imports: [YIconComponent],
  template: `<y-icon name="home" size="24" weight="bold" variant="solid" />`,
})
export class DemoComponent {}
```

Para el bundle mínimo, importa cada icono:

```ts
import { Component } from '@angular/core';
import { YiIconComponent, yiHome } from 'youricons/angular';

@Component({
  selector: 'app-demo',
  imports: [YiIconComponent],
  template: `<yi-icon [icon]="home" size="24" />`,
})
export class DemoComponent {
  home = yiHome;
}
```

Por nombre, registrando solo los iconos que uses:

```ts
// app.config.ts
import { provideYourIcons, yiHome, yiSearch } from 'youricons/angular';
export const appConfig = { providers: [provideYourIcons(yiHome, yiSearch)] };
```

```html
<yi-icon name="home" size="32" color="#4f46e5" title="Inicio" />
<yi-font-icon name="home" size="24" />   <!-- modo fuente: añade youricons/css a "styles" en angular.json -->
```

---

## Apps móviles (Android e iOS)

### React Native

```bash
npm i youricons react-native-svg
```

```jsx
import { YIcon } from 'youricons/react-native';

<YIcon name="home" size={24} color="#111" />                    // SVG (necesita react-native-svg)
<YIcon name="home" size={24} weight="bold" mode="font" />        // fuente (no necesita react-native-svg)
```

Para el modo fuente instala también `youricons-native` (`npm i youricons-native`) y enlaza sus fuentes
(puedes borrar las de los estilos y grosores que no uses). El modo SVG no lo necesita:
- **React Native CLI:** crea un `react-native.config.js` con
  `module.exports = { assets: ['./node_modules/youricons-native/dist/fonts'] }` y ejecuta `npx react-native-asset`
  (copia la fuente a Android y la registra en el `Info.plist` de iOS).
- **Expo:** `useFonts({ YourIcons: require('youricons-native/dist/fonts/YourIcons.ttf') })`.

**App de ejemplo:** `examples/react-native` (probada en Android). Para ejecutarla:

```bash
npm run build
npm pack --workspace=packages/youricons --workspace=packages/youricons-native --pack-destination examples/react-native/vendor
cd examples/react-native
npm install ./vendor/youricons-0.1.0.tgz ./vendor/youricons-native-0.1.0.tgz
npx react-native-asset          # copia YourIcons.ttf a Android e iOS
npx react-native run-android    # o run-ios
```

Si cambias los iconos, vuelve a compilar la app (no basta con recargar), porque la fuente va dentro del APK o IPA.

### Flutter

```yaml
# pubspec.yaml
dependencies:
  youricons:
    path: ../youricons/packages/flutter   # o la versión publicada en pub.dev
```

```dart
import 'package:youricons/youricons.dart';

Icon(YourIcons.home, size: 24, color: Colors.black)
Icon(YourIconsSolidBold.home)       // YourIcons{Thin,Light,Bold,Heavy}, YourIconsSolid{...}, YourIconsPixel
YiDuotoneIcon(YourIcons.home)       // duotone
Icon(YourIconsSolid.all['heart'])   // por nombre
```

### Android nativo (Kotlin / Jetpack Compose)

Instala `youricons-native` (o descárgalo) y copia el contenido de `youricons-native/dist/android/` a tu módulo:
- `res/drawable/yi_*.xml`: vector drawables (uno por icono)
- `res/font/youricons.ttf`: la fuente
- `YourIcons.kt` (constantes) y `YourIconsCompose.kt` (helper opcional)

```kotlin
// Vector drawable
Icon(painterResource(R.drawable.yi_home), contentDescription = "Inicio")
// Fuente
YiFontIcon(YourIcons.HOME, size = 24.sp)
// Views XML: android:src="@drawable/yi_home"  app:tint="?attr/colorPrimary"
```

### iOS nativo (Swift / SwiftUI / UIKit)

Arrastra a Xcode lo que hay en `youricons-native/dist/ios/` y las fuentes de `youricons-native/dist/fonts/`:
- `YourIcons.xcassets`: SVG vectoriales con template rendering (se pueden colorear)
- `YourIcons.ttf` (y las de los estilos que uses): añádelas al target y a `UIAppFonts` ("Fonts provided by application") en el Info.plist
- `YourIcons.swift`: enum `YourIcon` con todos los iconos

```swift
YourIcon.home.image.foregroundStyle(.blue)                 // SVG del asset catalog
YourIcon.home.text.font(.yourIcons(size: 24))              // fuente en SwiftUI
label.font = .yourIcons(size: 24); label.text = YourIcon.home.glyph   // UIKit
```

---

## Desarrollo

```bash
npm install
npm run build      # genera todos los paquetes (fuente, CSS, SVG, React, Vue, Angular, RN, Flutter, Android, iOS)
npm test           # pruebas de humo de todos los paquetes
npm run preview    # web local en http://localhost:4321 (landing + galería + subir iconos)
npm run site       # genera la web estática en site/dist (SITE_URL=https://... para la imagen de redes)
npm run brand      # logos, favicon e iconos de app en brand/guia (desde brand/brand.mjs)
npm run community  # trae de Firestore los iconos aprobados -> icons/community.mjs (luego npm run build)
npm run deploy     # genera la web y la sube a Firebase Hosting (https://youricons-3af51.web.app) + reglas de Firestore
npm run sheet      # sheet.svg: hoja de contacto con todos los iconos para revisarlos (ábrela en el navegador)
```

### Estructura

```
icons/                  definiciones de iconos (una categoría por archivo)
icons/svg/<categoria>/  SVG propios opcionales (solo rellenos, viewBox 0 0 24 24)
icons/codepoints.json   codepoints Unicode estables: NO lo borres (se mantiene entre versiones)
scripts/build.mjs       genera todo
scripts/lib/geometry.mjs  convierte trazos en contornos (paper.js) para que funcionen en la fuente
scripts/lib/font.mjs    fuente SVG intermedia, empaquetado WOFF2 (Brotli de Node) y lector de TTF
packages/youricons      el paquete que se publica (todo se genera en dist/)
packages/angular        código fuente de youricons/angular (lo compila ng-packagr; no se publica aparte)
site/                   web: index.html (landing + galería + subir), admin.html (revisión), community.js
firebase/               reglas e índices de Firestore (firebase.json en la raíz)
scripts/check-icons.mjs revisa un archivo de iconos suelto y genera hojas PNG
brand/                  marca: brand.mjs, fuentes y guia/ (npm run brand)
```

### Añadir un icono

Edita el archivo de su categoría en `icons/` y añade una entrada:

```js
'mi-icono': {
  tags: ['palabras', 'para', 'buscar'],
  draw: ({ s, circle, rect, fill, solid, dot, cutS, cutDisc }) => {
    circle(12, 12, 9);        // circunferencia (trazo)
    s('M8 12h8');             // cualquier path SVG como trazo de 2px
  },
},
```

Primitivas disponibles (cuadrícula 24×24):

| Primitiva | Qué hace |
|---|---|
| `s(d, w=2)` | Trazo de un path SVG con extremos y uniones redondeados |
| `fill(d)` | Rellena un path SVG |
| `solid(d)` | Relleno + trazo del mismo path (forma rellena con esquinas redondeadas) |
| `circle(cx, cy, r)` / `disc(cx, cy, r)` | Circunferencia con trazo / círculo relleno |
| `rect(x, y, w, h, rx)` / `box(x, y, w, h, rx)` | Rectángulo con trazo / relleno |
| `dot(cx, cy, r=1.25)` | Punto |
| `cut(d)`, `cutS(d, w)`, `cutDisc(...)`, `cutBox(...)`, `cutRing(...)` | Recortan lo dibujado hasta ese momento |

Las operaciones se aplican en orden (como un pintor). Para iconos "tachados", recorta primero un hueco
y dibuja después la línea: `cutS('M3 3l18 18', 5); s('M3 3l18 18');`

Cada icono funciona solo en todos los estilos, grosores y redondeces: los trazos (`s`, `circle`, `rect`,
`cutS`…) y los puntos cambian con el grosor, y los rellenos (`fill`, `disc`, `box`) no.

**Categorías:** cada icono hereda la categoría de su archivo (más `categories: [...]` del módulo, si las hay).
En el icono, `also: ['development']` añade categorías y `categories: [...]` las sustituye. Ejemplo: `easynat`
está en `logos` y `development`.

**Versión solid a mano:** si defines `<nombre>-fill` y existe `<nombre>`, no se crea un icono aparte: ese dibujo
pasa a ser la versión **solid** de `<nombre>`. Si no, el solid se genera automáticamente.

**Logos:** un archivo con `fixedWeight: true` (como `logos.mjs` y `social.mjs`) marca iconos que nunca cambian de
grosor ni de redondez.

Después, `npm run build`. El nuevo icono recibe el siguiente codepoint libre y los existentes no cambian.

También puedes meter un SVG en `icons/svg/<categoria>/<nombre>.svg`. Tiene que estar formado solo por
rellenos (las fuentes no entienden `stroke`), así que convierte antes los trazos a contornos en tu editor.

### Dependencias de desarrollo

Solo se usan para generar la librería; quien instala `youricons` no recibe ninguna.

| Paquete | Para qué |
|---|---|
| `paper` | Operaciones booleanas con curvas: convierte los trazos en contornos rellenos |
| `svg2ttf` | Genera el TTF (con ligaduras) a partir de la fuente SVG intermedia |
| `react`, `react-dom`, `vue` | Solo para `npm test` |
| `ng-packagr` y `@angular/*` (en `packages/angular`) | Compilar `youricons/angular` |

La fuente SVG intermedia, el WOFF2 (Brotli de `node:zlib`) y la verificación del TTF están hechos a mano en
`scripts/lib/font.mjs`.

### Comunidad (subidas, sugerencias y admin)

- **Subir un icono** (botón «Sube tu icono», sin cuenta). El SVG se lee en el navegador (`site/community.js`,
  `readSvg`): estilos CSS, `<use>`/`<symbol>`, clip-paths, transformaciones y evenodd se resuelven; lo blanco se
  convierte en hueco; se ajusta al cuadro de 24 con margen y el trazo se puede regular. Se guarda **solo la
  geometría** (paths); scripts, textos e imágenes se descartan. La vista previa muestra los 11 estilos.
- **Estilos al momento**: la web usa la misma geometría que el build (`scripts/lib/derive.mjs`, copiada a
  `assets/lib`) para dar a los iconos de la comunidad todos los estilos, grosores y esquinas. Al aprobar, el admin
  guarda esos datos (`data`) en el envío.
- **Usables ya en todas las plataformas**, sin esperar a una versión nueva del paquete:
  - React, Vue, Angular, React Native y `youricons/render` aceptan los datos del icono (`<YiIcon icon={datos} />`,
    `<yi-icon [icon]="datos">`, `toSvg(datos)`); la ficha del icono permite descargarlos como `<nombre>.json`.
  - **Fuente**: cada icono aprobado tiene un código propio (`cp`, U+F000–F8FF, lo asigna el admin al aprobar).
    La web genera sus fuentes en el navegador (`svg2ttf` empaquetado con esbuild en `assets/lib`) con los mismos
    nombres de familia que la librería, limitadas con `unicode-range` a esos códigos. Así
    `<i class="yi yi-<nombre> yi-bubble">` funciona en la galería y con el `<nombre>.css` descargable (lleva las
    fuentes de todos los estilos y grosores; se enlaza después de `youricons.css`). Para Flutter, Android e iOS
    se descarga un `.ttf` del estilo y grosor elegidos.
- **Sugerencias**: botón flotante → colección `messages` (idea, pedir un icono, mejora, error, otro).
- **`/admin`** (correo y contraseña de la cuenta de admin): iconos (pendientes / aprobados / rechazados, con
  los 11 estilos) y mensajes (nuevos / leídos).
- `npm run community && npm run build` mete los aprobados en el paquete (todos, también los de logos/redes, responden al grosor y a las esquinas: son dibujos con trazos).

**Antispam**: el visitante entra con una sesión anónima invisible (Firebase limita las cuentas nuevas por IP); cada
envío actualiza `limits/{uid}` en el mismo lote y las reglas exigen 30 s entre envíos y un máximo diario
(20 iconos, 10 mensajes); campo trampa y tiempo mínimo en los formularios; todo pasa por revisión. Opcional:
App Check con reCAPTCHA v3 poniendo `appCheckSiteKey` en `site/firebase.config.json`.

Proyecto: `youricons-3af51` (configuración pública en `site/firebase.config.json`).

- **Admin**: un único usuario de Authentication (correo/contraseña). Su uid está en `adminUid` de
  `site/firebase.config.json` y en `isAdmin()` de `firebase/firestore.rules`; si cambias de cuenta, cambia los dos.
- `firebase deploy --only auth,firestore` activa los proveedores (anónimo y correo) y sube reglas e índices;
  `npm run deploy` además sube la web.

### Publicar

Los iconos de la comunidad aprobados entran solos en el paquete con una versión nueva:

```bash
npm run release              # prueba local: trae los aprobados, compila, pasa los tests y deja
                             # release/youricons-<versión>.tgz (no publica ni cambia la versión)
npm i ./release/youricons-0.1.0.tgz   # en otro proyecto, para probarlo
```

Para publicar, en el panel de admin (`admin.html`) > **Publicar** se ve la versión que hay en npm, los
iconos aprobados que todavía no están en ella y el botón **Publicar versión nueva**. El botón lanza
`.github/workflows/release.yml` (no hay cron: solo corre cuando tú le das): sube la versión (patch),
compila, pasa los tests, publica en npm y guarda en el repo `icons/community.mjs`,
`icons/codepoints.json` y la versión. Si no hay iconos nuevos no hace nada, salvo que marques
«publicar aunque no haya iconos nuevos» (por ejemplo, tras cambiar el trazo de uno ya publicado).

Configuración, una sola vez:
- La primera versión se publica a mano desde tu ordenador (`npm login` y `npm publish` de cada paquete).
- Luego, en npmjs.com, en cada paquete (`youricons`, `youricons-svg`, `youricons-native`) > Settings >
  **Trusted Publisher** > GitHub Actions: tu usuario, el repositorio y el workflow `release.yml`. Así
  GitHub publica sin tokens de npm (no caducan ni hay que guardarlos). Solo publica en npm.
- En el panel, el repositorio (`usuario/repo`) y un token de GitHub *fine-grained* limitado a ese
  repositorio con el permiso **Actions: Read and write** (nada más). Se guarda solo en ese navegador.

A mano: `npm run release -- --publish` (sube la versión y publica).

## Licencia

MIT
