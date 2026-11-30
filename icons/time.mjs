const CAL = ({ rect, s }) => { rect(3, 5, 18, 16, 2); s('M3 10h18'); s('M8 3v4'); s('M16 3v4'); };

export default {
  category: 'time',
  icons: {
    'alarm-clock': { tags: ['alarma', 'despertador'], draw: ({ circle, s }) => {
      circle(12, 13, 7.5); s('M12 9.5V13l2 1.5'); s('M3 5.5 5.5 3'); s('M21 5.5 18.5 3'); s('M6.5 19 5 21'); s('M17.5 19l1.5 2');
    } },
    hourglass: { tags: ['reloj de arena', 'espera', 'tiempo'], draw: ({ s }) => {
      s('M5.5 2.5h13'); s('M5.5 21.5h13'); s('M7 2.5V6l5 6-5 6v3.5'); s('M17 2.5V6l-5 6 5 6v3.5');
    } },
    timer: { tags: ['temporizador', 'cronómetro'], draw: ({ circle, s }) => { circle(12, 13.5, 8); s('M12 13.5V9.5'); s('M10 2.5h4'); s('M18.5 6 20 7.5'); } },
    history: { tags: ['historial', 'reciente', 'pasado'], draw: ({ s }) => { s('M3 12a9 9 0 1 0 2.6-6.4L3 8'); s('M3 3v5h5'); s('M12 7.5V12l3 2'); } },
    'clock-fill': { tags: ['reloj', 'hora'], draw: ({ disc, cutS }) => { disc(12, 12, 10); cutS('M12 7v5l3 2'); } },
    'calendar-check': { tags: ['calendario', 'confirmado', 'evento'], draw: (c) => { CAL(c); c.s('M9 15.5l2 2 4-4'); } },
    'calendar-plus': { tags: ['calendario', 'nuevo evento'], draw: (c) => { CAL(c); c.s('M12 13v6'); c.s('M9 16h6'); } },
    'calendar-x': { tags: ['calendario', 'cancelar evento'], draw: (c) => { CAL(c); c.s('M9.5 13.5l5 5'); c.s('M14.5 13.5l-5 5'); } },
    'calendar-days': { tags: ['calendario', 'mes', 'días'], draw: (c) => {
      CAL(c); for (const y of [14, 17.5]) for (const x of [8, 12, 16]) c.dot(x, y, 1.1);
    } },
  },
};
