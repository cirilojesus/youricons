# Contribuir a youricons

¡Gracias por querer ayudar! Para proponer un icono, lo más fácil es subirlo desde
[la web](https://youricons-3af51.web.app). Si quieres tocar el código, aquí tienes lo necesario.

## Empezar

```bash
npm install
npm run build      # genera todos los paquetes (fuentes, CSS, SVG, React, Vue, Angular, React Native, Android, iOS)
npm test           # pruebas de humo de todos los paquetes
npm run preview    # web local en http://localhost:4321
```

| Comando | Qué hace |
|---|---|
| `npm run build` | Genera `packages/*/dist` a partir de `icons/` |
| `npm test` | Pruebas de humo |
| `npm run preview` | Web local (landing, galería y subida de iconos) |
| `npm run site` | Web estática en `site/dist` |
| `npm run sheet` | `sheet.svg`: hoja con todos los iconos para revisarlos |
| `npm run brand` | Logos, favicon e iconos de app en `brand/guia` (desde `brand/brand.mjs`) |

## Estructura

```
icons/                    definiciones de los iconos (una categoría por archivo)
icons/svg/<categoria>/    SVG propios opcionales (solo rellenos, viewBox 0 0 24 24)
icons/codepoints.json     códigos Unicode estables: no lo borres (se mantienen entre versiones)
icons/community.mjs       iconos de la comunidad aprobados (generado, no editar a mano)
scripts/build.mjs         genera todos los paquetes
scripts/lib/              geometría (trazos → contornos), estilos y fuentes
scripts/runtime/          renderer que usan los componentes
packages/youricons        paquete principal (todo se genera en dist/)
packages/youricons-svg    SVG sueltos
packages/youricons-native fuentes TTF, Android e iOS
packages/angular          código de youricons/angular (se compila con ng-packagr)
site/                     web: landing, galería, subida de iconos y panel de admin
brand/                    marca: brand.mjs, fuentes y guía
examples/react-native     app de ejemplo
```

## Añadir un icono

Edita el archivo de su categoría en `icons/` y añade una entrada:

```js
'mi-icono': {
  tags: ['palabras', 'para', 'buscar'],
  draw: ({ s, circle, rect, fill, solid, dot, cutS, cutDisc }) => {
    circle(12, 12, 9);   // circunferencia (trazo)
    s('M8 12h8');        // cualquier path SVG como trazo de 2px
  },
},
```

| Primitiva | Qué hace |
|---|---|
| `s(d, w=2)` | Trazo de un path SVG con extremos y uniones redondeados |
| `fill(d)` | Rellena un path SVG |
| `solid(d)` | Relleno + trazo del mismo path (forma rellena con esquinas redondeadas) |
| `circle(cx, cy, r)` / `disc(cx, cy, r)` | Circunferencia con trazo / círculo relleno |
| `rect(x, y, w, h, rx)` / `box(x, y, w, h, rx)` | Rectángulo con trazo / relleno |
| `dot(cx, cy, r=1.25)` | Punto |
| `cut(d)`, `cutS(d, w)`, `cutDisc(...)`, `cutBox(...)`, `cutRing(...)` | Recortan lo dibujado hasta ese momento |

- Las operaciones se aplican en orden, como un pintor. Para un icono tachado, recorta primero un hueco y dibuja
  después la línea: `cutS('M3 3l18 18', 5); s('M3 3l18 18');`
- Los trazos (`s`, `circle`, `rect`, `cutS`…) y los puntos cambian con el grosor; los rellenos (`fill`, `disc`,
  `box`) no. Cada icono funciona solo en todos los estilos, grosores y esquinas.
- **Categorías:** cada icono hereda la de su archivo. `also: ['development']` añade categorías y
  `categories: [...]` las sustituye.
- **Solid a mano:** si defines `<nombre>-fill` y existe `<nombre>`, ese dibujo pasa a ser la versión solid de
  `<nombre>`. Si no, el solid se genera solo.
- **Logos:** los archivos con `fixedWeight: true` (`logos.mjs`, `social.mjs`) no cambian de grosor ni de esquinas.
- También puedes poner un SVG en `icons/svg/<categoria>/<nombre>.svg`, formado solo por rellenos (convierte antes
  los trazos a contornos en tu editor).

Después, `npm run build`: el icono nuevo recibe el siguiente código libre y los existentes no cambian. Revisa el
resultado con `npm run preview` o `npm run sheet`.

## App de ejemplo (React Native)

```bash
npm run build
npm pack --workspace=packages/youricons --workspace=packages/youricons-native --pack-destination examples/react-native/vendor
cd examples/react-native
npm install ./vendor/youricons-<versión>.tgz ./vendor/youricons-native-<versión>.tgz
npx react-native-asset          # copia las fuentes a Android e iOS
npx react-native run-android    # o run-ios
```

Si cambias los iconos, vuelve a compilar la app: la fuente va dentro del APK o IPA.

## Dependencias de desarrollo

Solo sirven para generar la librería; quien instala `youricons` no recibe ninguna.

| Paquete | Para qué |
|---|---|
| `paper` | Operaciones booleanas con curvas: convierte los trazos en contornos |
| `svg2ttf` | Genera el TTF (con ligaduras) |
| `react`, `react-dom`, `vue` | Pruebas |
| `ng-packagr` y `@angular/*` | Compilar `youricons/angular` |

## Pull requests

1. Crea una rama a partir de `master`.
2. `npm run build && npm test` tienen que pasar.
3. Explica en el PR qué cambia y, si son iconos, añade una captura.
