/**
 * Qué papel tiene cada trazo al cambiar de estilo:
 * - "fill": parte del cuerpo. Se rellena en los estilos con relleno.
 * - "line": siempre es una línea. Es el valor por defecto.
 * - "cut": detalle encima del cuerpo. Se recorta de él en los estilos con relleno.
 * - "shine": brillo que solo aparece, recortado, cuando el cuerpo está relleno.
 * - "solid": relleno en todos los estilos, como en un logo.
 * - "hole": recorte de un "solid", en todos los estilos.
 * - "inlay": relleno dentro del cuerpo, como la carga de una batería. En los estilos con
 *   relleno se recorta.
 * - "area": cuerpo que solo se ve en los estilos con relleno. Su contorno va aparte, en líneas.
 * - "gap": borra lo que tiene debajo, para separar la raya de un icono tachado o una insignia.
 *
 * "gap" y "hole" borran los elementos anteriores, no los siguientes.
 */
export type Role = "fill" | "line" | "cut" | "shine" | "solid" | "hole" | "inlay" | "area" | "gap";

/**
 * `strokeWidth` es el grosor con peso "regular"; sin él son 2. Con 0 no hay trazo:
 * solo cuenta el interior de la figura.
 */
export type IconElement = [
    tag: string,
    attrs: Record<string, string | number>,
    role?: Role,
];

// Conserva los nombres exactos, para que el editor los autocomplete
export const defineIcons = <Name extends string>(icons: Record<Name, IconElement[]>) => icons;
