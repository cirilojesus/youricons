# youricons-native

Recursos nativos de [youricons](https://www.npmjs.com/package/youricons):

| Carpeta | Para |
|---|---|
| `dist/fonts/*.ttf` | iOS y React Native en modo fuente (`<YIcon mode="font" />` de `youricons/react-native`) |
| `dist/android/` | Android: vector drawables (`res/drawable`), fuentes (`res/font`), `YourIcons.kt` y `YourIconsCompose.kt` |
| `dist/ios/` | iOS: `YourIcons.xcassets` (SVG vectoriales) y `YourIcons.swift` |

**React Native (modo fuente):** en el `react-native.config.js` de tu app,
`module.exports = { assets: ['./node_modules/youricons-native/dist/fonts'] };` y `npx react-native-asset`.
Con Expo: `useFonts({ YourIcons: require('youricons-native/dist/fonts/YourIcons.ttf') })`.
Para el modo SVG (por defecto) no hace falta este paquete.

MIT.
