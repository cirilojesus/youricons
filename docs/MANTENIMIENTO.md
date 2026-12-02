# Mantenimiento

Notas para quien mantiene youricons: la web, la revisión de iconos de la comunidad y la publicación en npm.

## Web (Firebase)

- Hosting: https://youricons-3af51.web.app (proyecto de Firebase `youricons-3af51`).
- `npm run deploy` genera la web y la sube junto con las reglas de Firestore (`firebase/firestore.rules`).
- La configuración web de Firebase (`site/firebase.config.json`) es pública por diseño: lo que protege los datos son
  las reglas de Firestore.
- Para usar un dominio propio: añádelo en Firebase Hosting y genera la web con
  `SITE_URL=https://iconos.midominio.com/ npm run deploy`, o cambia la URL por defecto en `scripts/site.mjs`.

## Iconos de la comunidad

1. Alguien sube un icono desde la web: se guarda solo su geometría (paths) como envío pendiente.
2. En `/admin` (cuenta de administración) se revisa: nombre, categoría y etiquetas, con la vista previa de los
   11 estilos. Al aprobarlo se guardan los datos de todos los estilos y un código de fuente fijo (U+F000–F8FF).
3. Desde ese momento sale en la galería y se puede usar en todas las plataformas descargando sus datos o su fuente.
4. En la siguiente versión del paquete entra como un icono más.

Renombrar o retirar un icono aprobado se ve al momento en la galería; del paquete sale en la siguiente versión.

La cuenta de administración es un único usuario de Firebase Authentication. Su uid está en `adminUid` de
`site/firebase.config.json` y en `isAdmin()` de `firebase/firestore.rules`: si cambias de cuenta, cambia los dos y
vuelve a desplegar.

Las reglas limitan los envíos por usuario y todo pasa por revisión. Opcional: App Check con reCAPTCHA v3 poniendo
`appCheckSiteKey` en `site/firebase.config.json`.

## Publicar una versión

Desde el panel de admin, pestaña **Publicar**: muestra la versión de npm y los iconos aprobados que aún no están en
ella. El botón **Publicar versión nueva** lanza el workflow `.github/workflows/release.yml`, que:

1. trae los iconos aprobados (`npm run community`),
2. sube la versión (0.1.0 → 0.1.1) en los tres paquetes,
3. compila y pasa los tests,
4. publica `youricons`, `youricons-svg` y `youricons-native` en npm,
5. guarda en el repo `icons/community.mjs`, `icons/codepoints.json` y la versión, con su tag.

Si no hay iconos nuevos no publica nada, salvo que se marque «publicar aunque no haya iconos nuevos».

Configuración (una vez):

- **npm:** en cada paquete, *Settings → Trusted Publisher → GitHub Actions* con este repositorio y el workflow
  `release.yml`. Así GitHub publica sin tokens de npm.
- **Panel de admin:** el repositorio y un token *fine-grained* de GitHub limitado a este repositorio con el permiso
  *Actions: Read and write*. Se guarda solo en el navegador donde se pega.

En local:

```bash
npm run release                 # prueba: compila, pasa los tests y deja los paquetes en release/ (no publica)
npm run release -- --force      # lo mismo aunque no haya iconos nuevos
npm run release -- --publish    # sube la versión y publica (lo que hace el workflow)
```
