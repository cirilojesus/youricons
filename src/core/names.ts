/** "arrow-left" es YiArrowLeft al importarlo suelto: con "Yi" no se confunde con otro componente o librería. */
export const toExportName = (name: string) => "Yi" + name.replace(/(^|-)(.)/g, (_, __, letter) => letter.toUpperCase());

/** En cuántos archivos se reparten los iconos: con 256, pedir uno por nombre descarga unos 0,5 KB. */
export const FILE_COUNT = 256;

export const getFileIndex = (name: string) => {
    let hash = 0;
    for (const letter of name) hash = (hash * 31 + letter.charCodeAt(0)) | 0;
    return hash & (FILE_COUNT - 1);
};
