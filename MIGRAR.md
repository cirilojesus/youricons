# Pasar de la versión 0.1 a la 0.2

Lo más usado sigue igual: `npm i youricons`, `<YIcon name="home" />`, `<YiHome />`, `youricons/css`, las clases `yi yi-home yi-solid` y el enlace del CDN. **Los nombres y los códigos de los iconos no cambian.** Los dibujos sí son nuevos.

## Sigue funcionando con su nombre de antes

| Antes | Ahora se llama |
|---|---|
| `youricons/react-native` | `youricons/native` |
| `youricons/element` | `youricons/web` |
| `<yi-icon name="home" label="Inicio">` | `<your-icon name="home" title="Inicio">` |
| `--yi-secondary-color` | `--yi-secondary` |
| `dist/youricons.js`, para usar `<yi-icon>` desde un CDN | igual; también define `<your-icon>` |

## Hay que cambiarlo

| Antes | Ahora |
|---|---|
| `toSvg(yiHome, { size: 32 })` | `createIcon("home", { size: 32 })` |
| `YourIcons.toSvg("home")`, con el script del CDN | `<your-icon name="home">` |
| `<YiFontIcon name="home" />` | `<YIcon name="home" mode="font" />` |
| `<YiIcon icon={yiHome} />` | `<YiHome />` |
| `app.use(YourIcons)`, en Vue | `app.component("YIcon", YIcon)` |
| `<y-icon name="home">` y `YIconComponent`, en Angular | `<YIcon name="home" />` e `YIcon` |
| `<yi-icon [icon]="home">` y `yiHome`, en Angular | `<YIcon [icon]="YiHome" />` e `YiHome` |
| `provideYourIcons(…)`, en Angular | No hace falta: `<YIcon name="home" />` |
| `secondaryOpacity` | Pon la transparencia en `secondaryColor`: `"rgb(232 7 143 / 0.4)"` |
| `variant="depth"` | `variant="shadow"` |
| Segundo color en `yi-gradient` | Añade la clase `yi-two-colors` |
| `font-family: "YourIcons Solid"` | `font-family: "youricons-solid"`. `"YourIcons"` sigue funcionando |
| `youricons-native` y sus fuentes, en React Native | `npx youricons`: crea las fuentes de tu app |
| Los archivos de `youricons-svg` | `youricons/svg/home.svg`, solo el contorno normal |
| `youricons/scss/*` | `youricons/scss`, con `@include yi.icon("home")` |

`yi-pulse` ahora late en vez de girar a saltos. Para girar, usa `yi-spin`.

## Ya no está

- `require("youricons")` en versiones de Node que no cargan módulos ES con `require`: usa `import`.
- Las versiones antiguas de los frameworks. Ahora hacen falta React 18, Vue 3.5, Angular 22 o Svelte 5.20.
- `youricons/all`, `youricons/sprite`, `youricons/icons.json`, `youricons/glyphmap.json`, `youricons/render` y `youricons/fonts/*`.
- **Android, iOS y Flutter nativos.** Si los usas, quédate de momento en la versión 0.1. React Native y Expo sí funcionan.
