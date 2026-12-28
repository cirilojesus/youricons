# Moving from version 0.1 to 0.2

The most used parts stay the same: `npm i youricons`, `<YIcon name="home" />`, `<YiHome />`, `youricons/css`, the `yi yi-home yi-solid` classes and the CDN link. **Icon names and codes don't change.** The drawings are new.

## Still works under its old name

| Before | Now called |
|---|---|
| `youricons/react-native` | `youricons/native` |
| `youricons/element` | `youricons/web` |
| `<yi-icon name="home" label="Home">` | `<your-icon name="home" title="Home">` |
| `--yi-secondary-color` | `--yi-secondary` |
| `dist/youricons.js`, to use `<yi-icon>` from a CDN | the same; it also defines `<your-icon>` |

## Needs changing

| Before | Now |
|---|---|
| `toSvg(yiHome, { size: 32 })` | `createIcon("home", { size: 32 })` |
| `YourIcons.toSvg("home")`, with the CDN script | `<your-icon name="home">` |
| `<YiFontIcon name="home" />` | `<YIcon name="home" mode="font" />` |
| `<YiIcon icon={yiHome} />` | `<YiHome />` |
| `app.use(YourIcons)`, in Vue | `app.component("YIcon", YIcon)` |
| `<y-icon name="home">` and `YIconComponent`, in Angular | `<YIcon name="home" />` and `YIcon` |
| `<yi-icon [icon]="home">` and `yiHome`, in Angular | `<YIcon [icon]="YiHome" />` and `YiHome` |
| `provideYourIcons(…)`, in Angular | Not needed: `<YIcon name="home" />` |
| `secondaryOpacity` | Put the transparency in `secondaryColor`: `"rgb(232 7 143 / 0.4)"` |
| `variant="depth"` | `variant="shadow"` |
| Second color in `yi-gradient` | Add the `yi-two-colors` class |
| `font-family: "YourIcons Solid"` | `font-family: "youricons-solid"`. `"YourIcons"` still works |
| `youricons-native` and its fonts, in React Native | `npx youricons`: creates your app's fonts |
| The files in `youricons-svg` | `youricons/svg/home.svg`, regular outline only |
| `youricons/scss/*` | `youricons/scss`, with `@include yi.icon("home")` |

`yi-pulse` now beats instead of rotating in steps. To rotate, use `yi-spin`.

## No longer there

- `require("youricons")` in Node versions that can't load ES modules with `require`: use `import`.
- Old framework versions. It now needs React 18, Vue 3.5, Angular 22 or Svelte 5.20.
- `youricons/all`, `youricons/sprite`, `youricons/icons.json`, `youricons/glyphmap.json`, `youricons/render` and `youricons/fonts/*`.
- **Native Android, iOS and Flutter.** If you use them, stay on version 0.1 for now. React Native and Expo do work.
