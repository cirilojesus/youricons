const FILE = 'M14 2.5H6a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.5z';
const FOLDER = 'M3 6a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z';

export default {
  category: 'files',
  icons: {
    file: { tags: ['archivo', 'documento'], draw: ({ s }) => { s(FILE); s('M14 2.5v6h6'); } },
    'file-fill': { tags: ['archivo', 'documento'], draw: ({ solid, cutS }) => { solid(FILE); cutS('M14 1.5v7h7', 1.5); } },
    'file-text': { tags: ['documento', 'texto'], draw: ({ s }) => { s(FILE); s('M14 2.5v6h6'); s('M8 13h8'); s('M8 17h8'); s('M8 9h2'); } },
    'file-plus': { tags: ['nuevo archivo'], draw: ({ s }) => { s(FILE); s('M14 2.5v6h6'); s('M12 12v6'); s('M9 15h6'); } },
    'file-code': { tags: ['código', 'script'], draw: ({ s }) => { s(FILE); s('M14 2.5v6h6'); s('M10 12.5 8 15l2 2.5'); s('M14 12.5l2 2.5-2 2.5'); } },
    files: { tags: ['archivos', 'documentos'], draw: ({ s }) => {
      s('M16 2.5H9.5a2 2 0 0 0-2 2V16a2 2 0 0 0 2 2H19a2 2 0 0 0 2-2V7.5z'); s('M16 2.5v5h5'); s('M4 7v12.5a2 2 0 0 0 2 2h9');
    } },
    folder: { tags: ['carpeta', 'directorio'], draw: ({ s }) => s(FOLDER) },
    'folder-fill': { tags: ['carpeta', 'directorio'], draw: ({ solid }) => solid(FOLDER) },
    'folder-open': { tags: ['carpeta abierta'], draw: ({ s }) => {
      s('M5 20a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h4l2 2.5h6a2 2 0 0 1 2 2V10');
      s('M5 20h12.6a2 2 0 0 0 1.9-1.4l1.9-6.2a1 1 0 0 0-1-1.4H8.4a2 2 0 0 0-1.9 1.4z');
    } },
    'folder-plus': { tags: ['nueva carpeta'], draw: ({ s }) => { s(FOLDER); s('M12 10.5v6'); s('M9 13.5h6'); } },
    clipboard: { tags: ['portapapeles', 'pegar', 'paste'], draw: ({ s, rect }) => { s('M16 4.5h2a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2h2'); rect(8, 2.5, 8, 4, 1); } },
    'clipboard-check': { tags: ['tareas', 'checklist'], draw: ({ s, rect }) => {
      s('M16 4.5h2a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2h2'); rect(8, 2.5, 8, 4, 1); s('M9 14l2 2 4-4.5');
    } },
    archive: { tags: ['archivar', 'caja'], draw: ({ rect, s }) => { rect(2.5, 3.5, 19, 4.5, 1); s('M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8'); s('M10 12h4'); } },
    paperclip: { tags: ['adjunto', 'clip', 'attach'], draw: ({ s }) => s('M20.5 11.5l-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l8.6-8.6a3.7 3.7 0 0 1 5.2 5.2l-8.6 8.6a1.8 1.8 0 0 1-2.6-2.6l7.9-7.9') },
    save: { tags: ['guardar', 'disquete', 'floppy'], draw: ({ s }) => {
      s('M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z'); s('M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7'); s('M7 3v4h8');
    } },
    printer: { tags: ['imprimir', 'impresora', 'print'], draw: ({ s, rect }) => {
      s('M6 9V3h12v6'); s('M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2'); rect(6, 14, 12, 7, 0.5);
    } },
    book: { tags: ['libro', 'leer', 'biblioteca'], draw: ({ s }) => { s('M4 19.5V5a2 2 0 0 1 2-2h14v18H6.5A2.5 2.5 0 0 1 4 18.5a2.5 2.5 0 0 1 2.5-2.5H20'); } },
    'book-open': { tags: ['libro abierto', 'lectura', 'docs'], draw: ({ s }) => {
      s('M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z'); s('M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z');
    } },
    notebook: { tags: ['cuaderno', 'notas'], draw: ({ rect, s }) => { rect(5, 2.5, 14, 19, 2); s('M3 7h4'); s('M3 12h4'); s('M3 17h4'); s('M10.5 2.5v19'); } },
    cloud: { tags: ['nube', 'almacenamiento', 'storage'], draw: ({ s }) => s('M7 19a5 5 0 0 1-.6-9.96A6.5 6.5 0 0 1 18.5 9.5a4.75 4.75 0 0 1-1 9.5z') },
    'cloud-upload': { tags: ['subir a la nube'], draw: ({ s, cutS }) => {
      s('M8 19H7a5 5 0 0 1-.6-9.96A6.5 6.5 0 0 1 18.5 9.5a4.75 4.75 0 0 1-1 9.5H16'); s('M12 21v-8'); s('M9 15.5l3-3 3 3');
    } },
    'cloud-download': { tags: ['descargar de la nube'], draw: ({ s }) => {
      s('M8 17H7a5 5 0 0 1-.6-9.96A6.5 6.5 0 0 1 18.5 7.5a4.75 4.75 0 0 1-1 9.5H16'); s('M12 11v10'); s('M9 18l3 3 3-3');
    } },
  },
};
