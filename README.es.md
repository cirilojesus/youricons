<p align="center">
  <a href="https://youricons-3af51.web.app/es/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/cirilojesus/youricons/master/brand/logo-dk.svg" />
      <img src="https://raw.githubusercontent.com/cirilojesus/youricons/master/brand/logo.svg" alt="youricons" width="280" />
    </picture>
  </a>
</p>

<p align="center"><b>2.515 iconos en 11 estilos</b>, como SVG o como fuente, con el grosor y las esquinas que quieras.<br />React, Vue, Svelte, Angular, React Native, Expo y HTML, con las mismas opciones.</p>

<p align="center"><a href="https://github.com/cirilojesus/youricons/blob/master/README.md">English</a> · <b>Español</b></p>

<p align="center"><a href="https://youricons-3af51.web.app/es/"><b>Ver todos los iconos</b></a> · <a href="https://github.com/cirilojesus/youricons/blob/master/MIGRAR.md">¿Vienes de la 0.1?</a></p>

<p align="center"><img src="https://raw.githubusercontent.com/cirilojesus/youricons/master/brand/estilos.svg" alt="outline, solid, duotone, pixel, sketch, ink, bubble, shadow, 3d, neon, gradient" width="100%" /></p>

## Instalar

```sh
npm i youricons                                      # web
npx expo install youricons react-native-svg          # Expo
npm i youricons react-native-svg && npx pod-install  # React Native sin Expo
```

Para usar solo CSS no hay que instalar nada: basta con [un `<link>`](#solo-con-css).

Versiones mínimas: React 18, Vue 3.5, Svelte 5.20 o Angular 22. Android e iOS nativos (Kotlin, Swift) siguen en la versión 0.1.

## Usar

Hay dos formas, con las mismas opciones:

```jsx
import { YiHome, YIcon } from "youricons/react";

<YiHome size={24} color="red" weight="thin" />              // suelto: lo más ligero
<YIcon name="home" size={24} color="red" weight="thin" /> // por nombre: cuando el icono cambia
```

| Dónde | Importar | Suelto | Por nombre |
|---|---|---|---|
| React | `youricons/react` | `<YiHome size={24} />` | `<YIcon name="home" size={24} />` |
| Vue | `youricons/vue` | `<YiHome :size="24" />` | `<YIcon name="home" :size="24" />` |
| Svelte | `youricons/svelte` | `<YiHome size={24} />` | `<YIcon name="home" size={24} />` |
| Angular | `youricons/angular` | `<YIcon [icon]="YiHome" [size]="24" />` | `<YIcon name="home" [size]="24" />` |
| React Native y Expo | `youricons/native` | `<YiHome size={24} />` | `<YIcon name="home" size={24} />` |
| HTML y otros | `youricons/web` | – | `<your-icon name="home" size="24"></your-icon>` |
| HTML, solo con CSS | un `<link>`, sin instalar nada | – | `<i class="yi yi-home"></i>` |

El nombre de un icono suelto lleva `Yi` delante, mayúsculas y ningún guion: `arrow-left` es `YiArrowLeft`. En Angular hay que guardarlo en la clase: `readonly YiHome = YiHome`.

`size="24"`, entre comillas, funciona igual en todos. En HTML, `secondaryColor` se escribe `secondary-color`.

### Solo con CSS

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/youricons-css/youricons.css" />

<i class="yi yi-home yi-heavy"></i>

<!-- o escribiendo su nombre -->
<span class="yi yi-heavy">home</span>
```

Las fuentes ya hechas van en otro paquete, `youricons-css`, para que `youricons` siga siendo ligero. No hace falta instalarlo: el CDN lo sirve. En un proyecto con npm, `import "youricons/css"` hace lo mismo que el `<link>`. Los dos necesitan internet: si prefieres no depender de un CDN, instala `youricons-css` y usa `import "youricons-css"`, o copia sus archivos en tu web.

- En producción, fija la versión en el enlace para que no cambie sola: `youricons-css@0.2.0`.
- El estilo, el grosor y la animación son clases: `yi-solid`, `yi-thin`, `yi-spin`. El tamaño es el `font-size` y el color, el `color`.
- También hay clases de tamaño (`yi-xs`, `yi-sm`, `yi-lg`, `yi-2x` a `yi-5x`), de ancho fijo (`yi-fw`) y de giro (`yi-rotate-90`, `yi-rotate-180`, `yi-rotate-270`, `yi-flip-h`, `yi-flip-v`).
- El segundo color va en `style="--yi-secondary: hotpink; --yi-secondary-opacity: 1"`. En `gradient`, añade también la clase `yi-two-colors`.
- Escribiendo el nombre funcionan `outline`, `solid`, `pixel`, `sketch` e `ink`. Los demás estilos llevan un dibujo detrás y necesitan la clase del icono. Así, `sketch` se ve con un solo trazo de lápiz en lugar de dos.
- El CSS pesa 30 KB (gzip) y cada fuente trae los 2.515 iconos: unos 220 KB la normal. Solo se descargan las que usa la página. Para que pesen mucho menos, o para otras esquinas, genera la tuya con `npx youricons`.

#### En tus propias clases

Con la fuente, después de cargar la de `npx youricons` o el `<link>` de arriba. El código de cada icono está en la web, en la pestaña "Tu CSS":

```css
.my-button::before {
  content: "\e08a";
  font: 400 24px/1 "youricons"; /* o "youricons-solid", "youricons-pixel", "youricons-sketch", "youricons-ink" */
}
```

En SCSS, por su nombre. Un nombre mal escrito da error al compilar. Con Vite funciona tal cual; con el comando `sass`, escribe `pkg:youricons/scss` y añade `--pkg-importer=node`:

```scss
@use "sass:map";
@use "youricons/scss" as yi;

.my-button::before { @include yi.icon("home", $variant: "solid", $weight: "heavy"); }
.my-link::before { content: map.get(yi.$icons, "home"); font-family: yi.$family; }
```

Como máscara, sin fuentes. El color es el del fondo:

```css
.my-icon {
  width: 24px;
  height: 24px;
  background: currentColor;
  mask: url("youricons/svg/home.svg") center / contain no-repeat;
}
```

Los archivos son del contorno normal. Con otro estilo, la web copia la máscara con el dibujo dentro.

### Un dibujo que no está en la librería

`icon` acepta el dibujo en lugar del nombre. Es lo que copia la web para los iconos de la comunidad que aún no han llegado a la librería, y funciona con todos los estilos, solo como SVG:

```jsx
const tazaIcon = "iM10 2v3fM4 8h13v9H4Z";

<YIcon icon={tazaIcon} size={24} variant="3d" />
```

En HTML es `<your-icon icon="…">`, y sin componente, `createSvg(tazaIcon, { size: 24 })` de `youricons`.

## Qué descarga una página

| Qué | Cuánto (gzip) | Cuándo |
|---|---|---|
| Un icono suelto | 1,5 KB, y unos 0,04 KB por cada uno más | siempre |
| `YIcon` | 4,7 KB | siempre |
| Un icono por nombre | unos 0,5 KB | al aparecer |
| Motor de estilos | 7,2 KB, una sola vez | con un `variant` que no sea `outline`, con `corners` `soft` o `rounder`, o con un icono relleno, como los logos |

Lo que se descarga al aparecer deja su hueco reservado mientras llega. Para tener los estilos desde el principio, `import "youricons/variants"`. Al renderizar en un servidor, el HTML ya sale con todos los iconos dibujados.

### Sin conexión

Con el paquete instalado nada viene de un servidor externo, salvo las fuentes ya hechas de `youricons/css`. Los iconos sueltos van dentro de tu código; lo que se descarga al aparecer sale de tu propia web. Si falla, se vuelve a intentar al volver la conexión.

Para que todo funcione sin conexión desde el principio, por ejemplo en una PWA, Electron o Capacitor, impórtalo una vez. Suma unos 150 KB (gzip) con todos los iconos, estilos y animaciones:

```js
import "youricons/offline";
```

En React Native y Expo todo va dentro de la app y no se descarga nada.

## Opciones

| Opción | Valores | Por defecto |
|---|---|---|
| `size` | número o texto | `24` |
| `color` | cualquier color | el del texto (negro en React Native) |
| `variant` | `outline`, `solid`, `duotone`, `pixel`, `sketch`, `ink`, `bubble`, `shadow`, `3d`, `neon`, `gradient` | `outline` |
| `secondaryColor` | cualquier color; lo usan `duotone`, `shadow`, `3d`, `neon` y `gradient` | sale de `color` |
| `weight` | `thin`, `light`, `regular`, `bold`, `heavy` o un número | `regular` |
| `corners` | `sharp`, `round`, `soft`, `rounder` | `round` |
| `rotate` | grados: `90` | `0` |
| `flip` | `horizontal`, `vertical`, `both` | – |
| `animate` | `spin`, `pulse`, `bounce`, `shake`, `draw` | – |
| `title` | lo que dicen los lectores de pantalla | sin él, lo ignoran |
| `mode` | `svg`, `font` | `svg` |

`draw` hace que el icono se dibuje una vez; en los estilos rellenos y en la fuente se descubre de lado a lado. Las demás animaciones se repiten. Ninguna se mueve si el sistema pide menos movimiento.

## Como fuente

El paquete no trae fuentes. Hay dos formas de tenerlas:

- **Sin ejecutar nada, en web:** `import "youricons/css"`, y ya funciona `mode="font"`. Las carga desde un CDN: necesita internet.
- **Con un comando:** las genera solo con los iconos y estilos que usa tu proyecto. Pesan mucho menos, y funcionan sin conexión y en React Native.

```sh
npx youricons          # busca en src, o en la carpeta actual
npx youricons --help   # carpetas, iconos o estilos añadidos a mano
```

Escribe la carpeta `youricons`, que se importa una vez: `import "./youricons/font.css"` en web o `import "./youricons"` en React Native. Después, `<YIcon name="home" mode="font" />`.

- Vuelve a ejecutarlo cuando uses un icono o estilo nuevo.
- Busca los nombres escritos en el código. Si construyes alguno, como `` `arrow-${side}` ``, añádelo con `--icons arrow-left,arrow-right`.
- Hay un archivo por estilo, grosor y esquina, y el navegador solo descarga los que usa la página.
- Con `secondaryColor`, se dibujan como SVG `3d` en web y `gradient` en React Native. Ahí, también lo que falte en las fuentes, con un aviso en la consola.
- Un `weight` numérico usa el grosor con nombre más cercano.
- Los iconos sueltos son siempre SVG.
- También se puede usar sin componente: `<i class="yi yi-home yi-duotone yi-thin yi-soft"></i>`.

### En React Native

El comando y el código son los mismos con o sin Expo:

- **Con Expo** no hay que hacer nada más: las fuentes se cargan al abrir la app.
- **Sin Expo** van dentro de la app. Inclúyelas y vuelve a compilarla; repítelo cuando cambien:

  ```sh
  npx react-native-asset -a ./youricons/fonts
  ```

## Colaborar

Puedes subir tu propio icono desde [la web](https://youricons-3af51.web.app/es/). Para tocar el código, mira [CONTRIBUTING.md](https://github.com/cirilojesus/youricons/blob/master/CONTRIBUTING.md).

## Más del mismo autor

- **[easynat](https://easynat.web.app/es/)**: componentes de React Native para iOS, Android y web.
- **[Fastle](https://fastle-ui.web.app/es/)**: componentes web para React, Vue, Angular, Svelte y HTML.

## Licencia

[MIT](https://github.com/cirilojesus/youricons/blob/master/LICENSE)
