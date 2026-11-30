export default {
  category: 'text',
  icons: {
    'text-bold': { tags: ['negrita', 'texto', 'formato', 'bold'], draw: ({ s }) => { s('M7 4h6a4 4 0 0 1 0 8H7z'); s('M7 12h7.5a4 4 0 0 1 0 8H7z'); } },
    italic: { tags: ['cursiva', 'texto', 'formato'], draw: ({ s }) => { s('M10 4h9'); s('M5 20h9'); s('M15 4 9 20'); } },
    underline: { tags: ['subrayado', 'texto', 'formato'], draw: ({ s }) => { s('M6 3.5V10a6 6 0 0 0 12 0V3.5'); s('M4 21h16'); } },
    strikethrough: { tags: ['tachado', 'texto', 'formato'], draw: ({ s }) => {
      s('M16 6.5c-.8-1.3-2.3-2-4-2-2.5 0-4 1.3-4 3.2 0 1.4.8 2.4 2.5 3'); s('M4 12h16'); s('M8 17.5c.8 1.3 2.3 2 4 2 2.5 0 4-1.3 4-3.2 0-.9-.3-1.6-.9-2.3');
    } },
    heading: { tags: ['título', 'encabezado', 'h1'], draw: ({ s }) => { s('M6 4v16'); s('M18 4v16'); s('M6 12h12'); } },
    type: { tags: ['texto', 'fuente', 'tipografía'], draw: ({ s }) => { s('M4 7V4h16v3'); s('M12 4v16'); s('M9 20h6'); } },
    'align-left': { tags: ['alinear', 'izquierda', 'texto'], draw: ({ s }) => { s('M3 6h18'); s('M3 12h12'); s('M3 18h15'); } },
    'align-center': { tags: ['alinear', 'centro', 'texto'], draw: ({ s }) => { s('M3 6h18'); s('M6 12h12'); s('M4.5 18h15'); } },
    'align-right': { tags: ['alinear', 'derecha', 'texto'], draw: ({ s }) => { s('M3 6h18'); s('M9 12h12'); s('M6 18h15'); } },
    'align-justify': { tags: ['justificar', 'texto'], draw: ({ s }) => { s('M3 6h18'); s('M3 12h18'); s('M3 18h18'); } },
    'list-ordered': { tags: ['lista numerada', 'ordenada'], draw: ({ s }) => {
      s('M10 6h11'); s('M10 12h11'); s('M10 18h11');
      s('M4 4.5h1.25V9', 1.5); s('M3.5 9h3.5', 1.5); s('M3.5 14.5a1.6 1.6 0 0 1 3.2.3c0 1.2-3.2 2.2-3.2 3.7h3.4', 1.5);
    } },
    'list-checks': { tags: ['tareas', 'checklist', 'lista'], draw: ({ s }) => {
      s('M3 6l1.75 1.75L8 4.5'); s('M3 13l1.75 1.75L8 11.5'); s('M12 6h9'); s('M12 13h9'); s('M12 19.5h9'); s('M4 19.5h3');
    } },
    quote: { tags: ['cita', 'comillas', 'blockquote'], draw: ({ s }) => {
      s('M10 11H5.5a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2H8a2 2 0 0 1 2 2V11c0 4.5-2 7-6 8');
      s('M20.5 11H16a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2V11c0 4.5-2 7-6 8');
    } },
    indent: { tags: ['sangría', 'tabular'], draw: ({ s }) => { s('M3 5h18'); s('M11 10h10'); s('M11 15h10'); s('M3 20h18'); s('M3 9.5l3 3-3 3'); } },
    outdent: { tags: ['quitar sangría'], draw: ({ s }) => { s('M3 5h18'); s('M11 10h10'); s('M11 15h10'); s('M3 20h18'); s('M7 9.5l-3 3 3 3'); } },
    languages: { tags: ['idiomas', 'traducir', 'translate'], draw: ({ s }) => {
      s('M3 5.5h9'); s('M7.5 3v2.5'); s('M10.5 5.5c-1 4-3.5 7-7 8.5'); s('M5.5 9c1.5 2 3.5 3.5 6 4.5'); s('M12.5 21l4-9 4 9'); s('M14 18h5');
    } },
    eraser: { tags: ['borrador', 'goma', 'limpiar'], draw: ({ s }) => {
      s('M7 20.5 3.2 16.7a1.5 1.5 0 0 1 0-2.1L13.6 4.2a1.5 1.5 0 0 1 2.1 0l4.1 4.1a1.5 1.5 0 0 1 0 2.1L9.7 20.5z'); s('M20.5 20.5H7'); s('M8.5 9.5l6 6');
    } },
    'text-cursor': { tags: ['cursor', 'escribir', 'input'], draw: ({ s }) => { s('M9 4h1.5a1.5 1.5 0 0 1 1.5 1.5v13a1.5 1.5 0 0 1-1.5 1.5H9'); s('M15 4h-1.5A1.5 1.5 0 0 0 12 5.5v13a1.5 1.5 0 0 0 1.5 1.5H15'); s('M9.5 12h5'); } },
    pilcrow: { tags: ['párrafo', 'salto'], draw: ({ s }) => { s('M13 4v16'); s('M17 4v16'); s('M19 4H9.5a4.5 4.5 0 0 0 0 9H13'); } },
  },
};
