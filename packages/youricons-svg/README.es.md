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
  Los iconos de <a href="https://www.npmjs.com/package/youricons">youricons</a> como <b>archivos <code>.svg</code> sueltos</b>, en sus 11 estilos.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/youricons-svg"><img src="https://img.shields.io/npm/v/youricons-svg?color=E8078F&label=npm" alt="versión en npm" /></a>
  <a href="https://github.com/cirilojesus/youricons/blob/master/LICENSE"><img src="https://img.shields.io/npm/l/youricons-svg?color=25264F&label=licencia" alt="licencia MIT" /></a>
</p>

[English](https://github.com/cirilojesus/youricons/tree/master/packages/youricons-svg) · **Español**


<p align="center">
  <img src="https://youricons-3af51.web.app/assets/readme/estilos.svg" alt="Los 11 estilos" width="100%" />
</p>

## ¿Es este el paquete que necesitas?

| Quieres… | Usa |
|---|---|
| Poner un icono con `<img>`, como fondo o máscara en CSS, o usarlo en Figma, Illustrator, Keynote… | **`youricons-svg`** (este) |
| Iconos en React, Vue, Angular, React Native, HTML con `<yi-icon>` o como fuente (`<i class="yi yi-home">`) | [`youricons`](https://www.npmjs.com/package/youricons) |
| Iconos en Android o iOS nativos | [`youricons-native`](https://www.npmjs.com/package/youricons-native) |

Estos archivos vienen con el grosor y las esquinas normales. Si los necesitas con otro grosor o con otras esquinas,
usa `youricons` o cópialos desde [la web](https://youricons-3af51.web.app), que te deja ajustarlos antes de copiar.

## Instalación

```bash
npm i youricons-svg
```

O sin instalar nada, desde el CDN:

```
https://cdn.jsdelivr.net/npm/youricons-svg/dist/outline/home.svg
```

## Dónde está cada icono

```
youricons-svg/dist/<estilo>/<nombre>.svg
```

| Estilo | Carpeta | Ejemplo |
|---|---|---|
| Contorno | `outline` | `dist/outline/home.svg` |
| Relleno | `solid` | `dist/solid/home.svg` |
| Dos tonos | `duotone` | `dist/duotone/home.svg` |
| Pixel art | `pixel` | `dist/pixel/home.svg` |
| Dibujado a mano | `sketch` | `dist/sketch/home.svg` |
| Tinta | `ink` | `dist/ink/home.svg` |
| Inflado | `bubble` | `dist/bubble/home.svg` |
| Con sombra | `shadow` | `dist/shadow/home.svg` |
| 3D | `3d` | `dist/3d/home.svg` |
| Neón | `neon` | `dist/neon/home.svg` |
| Degradado | `gradient` | `dist/gradient/home.svg` |

Los nombres van en minúsculas y con guiones (`arrow-left`, `shopping-cart`). Búscalos en
**[la web](https://youricons-3af51.web.app)**.

## Cómo usarlos

### Con `<img>`

```html
<img src="node_modules/youricons-svg/dist/outline/home.svg" width="24" height="24" alt="Inicio" />
```

Con `<img>` el icono sale **negro** (el navegador no le pasa el color del texto). Para elegir el color, usa la
máscara de CSS de abajo o pega el SVG dentro del HTML.

### Como máscara en CSS (con el color que quieras)

```css
.icono-inicio {
  display: inline-block;
  width: 24px;
  height: 24px;
  background-color: currentColor;   /* el color del icono: el del texto, o el que pongas */
  -webkit-mask: url('youricons-svg/dist/outline/home.svg') center / contain no-repeat;
          mask: url('youricons-svg/dist/outline/home.svg') center / contain no-repeat;
}
```

```html
<span class="icono-inicio" style="color: #E8078F"></span>
```

### Pegado dentro del HTML

Abre el archivo, copia su contenido y pégalo en tu HTML. Así toma el color del texto (`currentColor`) y puedes
cambiarle el tamaño con `width` y `height`.

### Con un bundler (Vite, webpack…)

```js
import homeUrl from 'youricons-svg/dist/outline/home.svg';

img.src = homeUrl;
```

### En herramientas de diseño

Arrastra los archivos de `dist/<estilo>/` a Figma, Sketch, Illustrator, Keynote o PowerPoint.

---

<p align="center">
  <a href="https://youricons-3af51.web.app">Ver todos los iconos</a> ·
  <a href="https://www.npmjs.com/package/youricons">youricons</a> ·
  <a href="https://github.com/cirilojesus/youricons">GitHub</a> ·
  Licencia MIT
</p>
