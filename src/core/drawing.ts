/**
 * Un icono compilado es un solo texto: por cada trazo, la letra de su papel (roles.ts), su grosor
 * si no es el normal y su path. "fM3 10l9-7 9 7i1.5M5 9h2" son un "fill" y un "line" de grosor 1.5.
 * Los logos, que no cambian con el grosor ni las esquinas, empiezan por "!".
 */

/**
 * [todo, papel, grosor, path] de cada trazo. Solo deja pasar letras y números de un path: el
 * dibujo puede venir de fuera (`icon`) y acaba dentro del HTML.
 */
export const readParts = (icon: string) => icon.matchAll(/([bfgiknorw])([\d.]*)(M[-\s\d.,aAcCehHlLmMqQsStTvVzZ]+)/g);

export const isFixed = (icon: string) => icon[0] === "!";
