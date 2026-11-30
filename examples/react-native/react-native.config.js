// Enlaza las fuentes de youricons (paquete youricons-native) en Android (assets/fonts) e iOS (Info.plist)
// con `npx react-native-asset`. Solo hace falta para el modo fuente; el modo SVG no las necesita.
module.exports = {
  assets: ['./node_modules/youricons-native/dist/fonts'],
};
