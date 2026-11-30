export default {
  category: 'development',
  icons: {
    code: { tags: ['código', 'programar', 'html'], draw: ({ s }) => { s('M16 18l6-6-6-6'); s('M8 6l-6 6 6 6'); } },
    'code-slash': { tags: ['código', 'etiqueta'], draw: ({ s }) => { s('M17 17l5-5-5-5'); s('M7 7l-5 5 5 5'); s('M14 4l-4 16'); } },
    braces: { tags: ['llaves', 'json', 'objeto'], draw: ({ s }) => {
      s('M8 3H7a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2v2a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h1');
      s('M16 3h1a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2v2a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2h-1');
    } },
    terminal: { tags: ['consola', 'shell', 'cli'], draw: ({ s }) => { s('M4 17l6-5-6-5'); s('M12 19h8'); } },
    'terminal-square': { tags: ['consola', 'shell'], draw: ({ rect, s }) => { rect(3, 3, 18, 18, 2); s('M7.5 9l3 3-3 3'); s('M13 15h3.5'); } },
    'git-branch': { tags: ['git', 'rama', 'branch'], draw: ({ circle, s }) => { circle(6, 18.5, 2.5); circle(6, 5.5, 2.5); circle(18, 6.5, 2.5); s('M6 8v8'); s('M18 9a9 9 0 0 1-9 8.5'); } },
    'git-commit': { tags: ['git', 'commit'], draw: ({ circle, s }) => { circle(12, 12, 3.5); s('M2 12h6.5'); s('M15.5 12H22'); } },
    'git-merge': { tags: ['git', 'fusionar', 'merge'], draw: ({ circle, s }) => { circle(18, 18, 2.5); circle(6, 6, 2.5); s('M6 8.5V21'); s('M6 8.5a9 9 0 0 0 9.5 9.5'); } },
    'git-pull-request': { tags: ['git', 'pr', 'pull request'], draw: ({ circle, s }) => {
      circle(18, 18, 2.5); circle(6, 6, 2.5); s('M6 8.5V21'); s('M18 15.5V9a3 3 0 0 0-3-3h-3'); s('M14.5 3.5 12 6l2.5 2.5');
    } },
    bug: { tags: ['error', 'bicho', 'debug'], draw: ({ s }) => {
      s('M8 9.5a4 4 0 0 1 8 0v5a4 4 0 0 1-8 0z'); s('M9.5 5.5 8 3.5'); s('M14.5 5.5 16 3.5'); s('M8 12H3'); s('M21 12h-5');
      s('M8 9 4.5 7.5'); s('M16 9l3.5-1.5'); s('M8 16l-3.5 2'); s('M16 16l3.5 2'); s('M12 10v8.5');
    } },
    layers: { tags: ['capas', 'apilar', 'stack'], draw: ({ s }) => { s('M12 2.5 2.5 7.5 12 12.5l9.5-5z'); s('M2.5 12 12 17l9.5-5'); s('M2.5 16.5 12 21.5l9.5-5'); } },
    command: { tags: ['cmd', 'atajo', 'mac'], draw: ({ s }) => s('M9 9V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3z') },
    api: { tags: ['api', 'endpoint', 'rest'], draw: ({ circle, s }) => {
      circle(12, 12, 3); s('M12 3v6'); s('M12 15v6'); s('M3 12h6'); s('M15 12h6');
    } },
    puzzle: { tags: ['plugin', 'extensión', 'pieza'], draw: ({ s }) => {
      s('M4 8.5a1 1 0 0 1 1-1h3.5V6a2.5 2.5 0 0 1 5 0v1.5H17a1 1 0 0 1 1 1V12h1.5a2.5 2.5 0 0 1 0 5H18v3.5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z');
    } },
    binary: { tags: ['binario', 'datos'], draw: ({ rect, s }) => { rect(5, 3, 4, 7, 2); s('M15 3h2v7'); s('M15 10h4'); s('M5 14h2v7'); s('M5 21h4'); rect(15, 14, 4, 7, 2); } },
    variable: { tags: ['variable', 'función', 'fx'], draw: ({ s }) => { s('M7.5 3.5a14 14 0 0 0 0 17'); s('M16.5 3.5a14 14 0 0 1 0 17'); s('M9 9l6 6'); s('M15 9l-6 6'); } },
    sitemap: { tags: ['estructura', 'árbol', 'jerarquía'], draw: ({ rect, s }) => {
      rect(9, 2.5, 6, 5, 1); rect(2.5, 16.5, 6, 5, 1); rect(15.5, 16.5, 6, 5, 1); s('M12 7.5v4.5'); s('M5.5 16.5v-3a1.5 1.5 0 0 1 1.5-1.5h10a1.5 1.5 0 0 1 1.5 1.5v3');
    } },
  },
};
