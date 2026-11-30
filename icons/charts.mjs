const AXES = 'M3 3v16a2 2 0 0 0 2 2h16';

export default {
  category: 'charts',
  icons: {
    'bar-chart': { tags: ['gráfico', 'barras', 'estadísticas'], draw: ({ s }) => { s(AXES); s('M8 17v-4'); s('M12.5 17V7'); s('M17 17v-7'); } },
    'bar-chart-horizontal': { tags: ['gráfico', 'barras'], draw: ({ s }) => { s(AXES); s('M7 7h6'); s('M7 11.5h11'); s('M7 16h8'); } },
    'line-chart': { tags: ['gráfico', 'línea', 'tendencia'], draw: ({ s }) => { s(AXES); s('M7 15l4-4.5 3 3L19.5 7'); } },
    'area-chart': { tags: ['gráfico', 'área'], draw: ({ s, solid }) => { s(AXES); solid('M7 17v-4l3.5-4 3 3L18 7.5V17z'); } },
    'pie-chart': { tags: ['gráfico', 'circular', 'tarta'], draw: ({ s }) => { s('M21 12A9 9 0 1 1 12 3'); s('M12 3a9 9 0 0 1 9 9h-9z'); } },
    'donut-chart': { tags: ['gráfico', 'dona', 'anillo'], draw: ({ circle, s }) => { circle(12, 12, 9); circle(12, 12, 4); s('M12 3v5'); s('M15.5 14l4.3 2.5'); } },
    'scatter-chart': { tags: ['gráfico', 'dispersión', 'puntos'], draw: ({ s, dot }) => { s(AXES); dot(8, 15, 1.5); dot(11, 10.5, 1.5); dot(15, 13, 1.5); dot(17.5, 7.5, 1.5); dot(13, 6.5, 1.5); } },
    gauge: { tags: ['velocímetro', 'rendimiento', 'medidor'], draw: ({ s, dot }) => { s('M4 18a9 9 0 1 1 16 0'); s('M12 14l4-4.5'); dot(12, 14, 1.75); } },
    table: { tags: ['tabla', 'hoja de cálculo', 'datos'], draw: ({ rect, s }) => { rect(3, 3, 18, 18, 2); s('M3 9h18'); s('M3 15h18'); s('M9.5 9v12'); } },
    kanban: { tags: ['tablero', 'tareas', 'columnas'], draw: ({ rect, s }) => { rect(3, 3, 18, 18, 2); s('M8 7.5v7'); s('M12 7.5v4'); s('M16 7.5v9'); } },
    presentation: { tags: ['presentación', 'pizarra', 'diapositiva'], draw: ({ s }) => {
      s('M2 3h20'); s('M3.5 3v11a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2V3'); s('M12 16v3'); s('M8 21l4-2 4 2'); s('M7.5 11.5l3-3 2 2 4-4');
    } },
  },
};
