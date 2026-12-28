/** Para escribir un valor dentro de un atributo. */
export const escape = (value: unknown) =>
    String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
