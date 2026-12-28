# Colaborar en youricons

Para proponer un icono, lo más fácil es subirlo desde [la web](https://youricons-3af51.web.app/es/). Si quieres tocar el código:

```sh
npm install
npm run build   # la librería, en dist
npm run check   # los tipos
npm test        # las pruebas; necesitan el build
```

## Agregar un icono

1. Añádelo en su categoría, en `src/core/icons/`, indicando el papel de cada trazo para que funcionen todos los estilos:
   - `"fill"`: parte del cuerpo; se rellena.
   - `"line"`: siempre es una línea (por defecto).
   - `"cut"`: detalle encima del cuerpo; se recorta de él.
   - `"shine"`: brillo que solo aparece con el cuerpo relleno.
   - Para logos, iconos tachados o con insignia hay más papeles, explicados en `src/core/icons/types.ts`.
2. Ejecuta `npm run build`. `npm run build:css` actualiza el paquete `youricons-css`, en `dist-css`. Los dos se publican con la misma versión, y `youricons-css` primero.

Guarda en git `scripts/icons/codepoints.json`: mantiene fijo el código de cada icono en la fuente.

## La web

```sh
npm run site           # http://127.0.0.1:5196, en español; el panel está en /admin.html
npm run site:build     # la web para publicar, en site/dist: inglés en / y español en /es/
npm run site:preview   # http://127.0.0.1:5197, lo que se va a publicar
```

La primera vez genera todas las fuentes y tarda varios minutos. Los textos se escriben en español y su traducción va en `site/i18n/en.json`; si falta alguna, `site:build` lo dice.

`npm run site` usa los datos reales de Firebase: lo que envíes desde ahí llega al panel de verdad.

### Iconos de la comunidad

1. Alguien sube un SVG en la web, que lo convierte y enseña cómo queda en cada estilo.
2. Lo apruebas en `/admin`: sale en la galería al momento, con el código para usarlo.
3. `npm run community` trae los aprobados a la librería y `npm run build` los compila. Desde esa versión se usan por su nombre y como fuente.

## Ejemplos

```sh
npm install
npm run example:html      # http://127.0.0.1:5191
npm run build:css         # y abre examples/css/index.html en el navegador
npm run example:react     # http://127.0.0.1:5192
npm run example:vue       # http://127.0.0.1:5193
npm run example:svelte    # http://127.0.0.1:5194
npm run example:angular   # http://127.0.0.1:5195
npm run example:expo
```

El de HTML genera las fuentes de los 2.515 iconos en todos los estilos: la primera vez tarda varios minutos.

## Carpetas

- `src/core`: los iconos, los estilos y las opciones.
- `src/frameworks`: un componente por framework.
- `src/cli`: el comando que genera las fuentes.
- `src/utils`: funciones de apoyo (geometría, esquinas, lectura de paths, trazo a mano).
- `scripts`: compila la librería y los iconos.
- `site`: la web, con la galería, la subida de iconos y el panel de revisión.
- `brand`: el logo, en todas sus versiones.
- `firebase`: las reglas de la base de datos de la web.
- `examples`: una prueba por framework.
- `tests`: las pruebas automáticas. `npm run build` y `npm test`.
- `dist`: resultado de `npm run build`. No se edita.
- `dist-css`: el paquete `youricons-css`, resultado de `npm run build:css`. No se edita.
