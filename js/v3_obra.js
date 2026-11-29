/* Genesis · versión 3: la obra sin guitarra ni batería.
   La partitura (js/partitura.js) la comparten las versiones 1, 2 y 3, y la versión 1 todavía tiene guitarra y batería.
   Este archivo se carga justo después de la partitura, solo en la versión 3, y la adapta:
   · nombres de sección sin batería, platillos ni guitarra (la melodía la toca el Teclado líder)
   · instrucciones y avisos sin la batería, y textos que ya no hablan de guitarra, batería ni platillos */
(function () {
  const P = window.PARTITURA;
  if (!P) return;
  // NIVEL DE REFERENCIA POR ROL (dB), el mismo en la página y en la app. Se ajusta en el ensayo con el sistema de sonido
  // de la sala: 0 = como suena ahora; +3 ≈ un poco más fuerte; −3 ≈ un poco más suave; −6 ≈ la mitad.
  // Vale para cada laptop que toca ese rol y para la orquesta de ensayo. ("guitarra" es el id interno del Teclado líder.)
  // Balance medido (27-11-2026) con un filtro de parlante de laptop (bajo 150 Hz casi no suena), promediando 4 partes:
  // la melodía quedaba enterrada (−27 dB) y la voz interior era lo más fuerte (−15 dB). Objetivo: melodía adelante
  // (−20), arpegios 3 dB atrás (−23), bajo presente (−22), voz interior y ambientes de fondo (−24 / −25).
  // Teclados 1 y 2 (versión 3): en vez del Fa pedal largo del T2, una contramelodía en los mismos 7 lugares, toda arriba
  // del arpegio (no comparte teclas con él), en PREGUNTA Y RESPUESTA: cada uno sigue con su mitad del arpegio y la
  // contramelodía se turna por compás. Frase de 4 compases sobre B♭m7 → G♭maj7:
  //   T1 (B♭m7): Fa5–Re♭6   | T2 (G♭maj7): Si♭5 | T1 (B♭m7): Re♭6–Fa5 | T2 (G♭maj7): Sol♭5–Fa5
  // En el Desenlace (solo B♭m7) se turnan compás por medio. La pista Pedal F sigue igual para la versión 2 y para el
  // Ambiente brillo (se afina con ella).
  if (P.midi) {
    P.midi.pistas = (P.midi.pistas || []).concat([
      { id: "contra1", nombre: "Contramelodía T1 (pregunta)", archivo: "midi/genesis_contramelodia_T1.mid", preset: "lead" },
      { id: "contra2", nombre: "Contramelodía T2 (respuesta)", archivo: "midi/genesis_contramelodia_T2.mid", preset: "lead" },
    ]);
    const atras = { 77: 0.55, 78: 0.55, 82: 0.55, 85: 0.55 };   // la contramelodía, un poco atrás del arpegio
    P.midi.reparto = Object.assign({}, P.midi.reparto, {
      "teclado-1": { pistas: ["medio", "contra1"], notas: [61, 65, 66, 77, 85], volumen: atras },          // arpegio Re♭4 Fa4 Sol♭4 + Fa5 Re♭6
      "teclado-2": { pistas: ["medio", "contra2"], notas: [68, 70, 72, 73, 77, 78, 82, 85], volumen: atras },  // arpegio La♭4–Re♭5 + Sol♭5 Si♭5 (Fa5 Re♭6)
    });
  }
  // Las instrucciones que hablaban del Fa pedal
  const CONTRA = {
    "0:40.62": ["CONTRAMELODÍA en pregunta y respuesta con el teclado 2: tú cantas en B♭m7 (Fa–Re♭ arriba, notas largas) y él te responde en G♭maj7. Sigue tu mitad del arpegio.",
                "CONTRAMELODÍA en pregunta y respuesta con el teclado 1: él canta en B♭m7 y tú respondes en G♭maj7 (Si♭ arriba; después Sol♭–Fa). Sigue tu mitad del arpegio."],
    "1:02.77": ["Sigue la pregunta y respuesta.", "Sigue la pregunta y respuesta."],
    "1:10.15": ["Sigue la contramelodía; termina en 1:17.", "Sigue la contramelodía; termina en 1:17."],
    "1:17.54": [null, "Termina la contramelodía. Sigue el arpegio con el teclado 1: La♭ y Do."],
    "2:16.62": ["Vuelve la pregunta y respuesta: tú en B♭m7, el teclado 2 en G♭maj7.", "Vuelve la pregunta y respuesta: el teclado 1 en B♭m7, tú en G♭maj7."],
    "2:31.38": ["Sigue la pregunta y respuesta y tu mitad del arpegio.", "Sigue la pregunta y respuesta y tu mitad del arpegio."],
    "3:45.23": ["Vuelve la contramelodía (una frase): tú preguntas.", "Vuelve la contramelodía (una frase): tú respondes."],
    "3:52.62": ["Sigue la contramelodía.", "Sigue la contramelodía."],
    "4:59.08": ["PREGUNTA Y RESPUESTA otra vez: tú en B♭m7, el teclado 2 en G♭maj7, y tu mitad del arpegio.", "PREGUNTA Y RESPUESTA otra vez: el teclado 1 en B♭m7, tú en G♭maj7, y tu mitad del arpegio."],
    "5:43.38": ["Contramelodía sobre B♭m7, turnándose compás por medio con el teclado 2 (tú empiezas).", "Contramelodía sobre B♭m7, turnándose compás por medio con el teclado 1 (él empieza)."],
    "6:00.00": [null, "Termina la contramelodía: una nota (Si♭) y silencio."],
  };
  P.secciones.forEach(s => {
    const c = CONTRA[s.inicio]; if (!c || !s.instrucciones) return;
    if (c[0] && s.instrucciones["teclado-1"]) s.instrucciones["teclado-1"] = c[0];
    if (c[1] && s.instrucciones["teclado-2"]) s.instrucciones["teclado-2"] = c[1];
  });
  const EV2 = { "En 5 s: Fa agudo largo (pedal F)": "En 5 s: contramelodía con el teclado 1", "En 5 s: suelta el Fa agudo": "En 5 s: termina la contramelodía",
    "En 5 s: vuelve el pedal F": "En 5 s: vuelve la contramelodía", "En 5 s: vuelve el Fa agudo largo": "En 5 s: vuelve la contramelodía" };
  if (P.eventos) P.eventos.forEach(e => { if ((e.perfiles || []).includes("teclado-2") && EV2[e.texto]) e.texto = EV2[e.texto]; });

  // Disposición de la orquesta en el escenario (vista de arriba, el público arriba). n: número de laptop.
  // x, y: posición en % del dibujo (x de izquierda a derecha, y desde el público hacia el fondo).
  P.disposicion = [
    { n: 10, rol: "guitarra",   quien: "Felipe",  x: 50, y: 24 },
    { n: 8,  rol: "teclado-1",  quien: "Lucas",   x: 27, y: 40 },
    { n: 3,  rol: "teclado-2",  quien: "Lukas",   x: 73, y: 40 },
    { n: 4,  rol: "teclado-4",  quien: "Vero",    x: 50, y: 55 },
    { n: 7,  rol: "teclado-3",  quien: "Gabriel", x: 50, y: 70 },
    { n: 6,  rol: "ambiente-1", quien: "Profe",   x: 31, y: 86 },
    { n: 5,  rol: "ambiente-3", quien: "Yair",    x: 69, y: 86 },
  ];

  P.niveles = {
    "teclado-1": 0,     // arpegio
    "teclado-2": 4,     // arpegio (sonaba 4 dB más bajo que el teclado 1)
    "teclado-3": -7,    // bajo (antes era lo que saturaba la mezcla y los parlantes)
    "teclado-4": -8.5,  // voz interior (era lo más fuerte de la orquesta)
    "guitarra": 7.5,    // Teclado líder: la melodía, adelante
    "ambiente-1": 0,    // Ambiente
    "ambiente-3": -1,   // Ambiente brillo
  };
  // Volumen general con que parte cada laptop al activar el sonido (0 a 1). El volumen del computador va aparte: fijarlo igual en todas.
  P.volumenGeneral = 0.8;
  const NOMBRES = {
    "Intro · Ritmo batería": "Intro · Drone en Re♭",
    "Intro · Guitarra y teclados": "Intro · Melodía y teclados",
    "Intro · Platillos y distorsión": "Intro · Distorsión",
    "Desarrollo · Sin platillos": "Desarrollo · Notas largas",
    "Desarrollo · Platillos": "Desarrollo · Crece",
    "Desarrollo 2 · Platillos": "Desarrollo 2 · Decrece",
    "Desarrollo 2 · Sin platillos": "Desarrollo 2 · Notas largas",
    "Intro 2 · Platillos y distorsión": "Intro 2 · Distorsión",
    "Intro 2 · Guitarra y teclados": "Intro 2 · Melodía y teclados",
    "Desenlace · Sin batería": "Desenlace · Suave",
  };
  // Textos que nombran la guitarra, la batería o los platillos → su versión sin ellos
  const TEXTOS = [
    [/Entran guitarra y teclados\./g, "Entran la melodía y los teclados."],
    [/entran guitarra y teclados/g, "entran la melodía y los teclados"],
    [/Entran los platillos y la distorsión en los teclados medios\./g, "Entra la distorsión en los teclados medios."],
    [/platillos y distorsión/g, "distorsión"],
    [/Desarrollo: la batería quita los platillos\. El /g, "Desarrollo: el "],
    [/^Sin platillos\. /g, ""],
    [/ ?Destellos con la batería\./g, ""],
    [/,? ?la batería\b[^.]*\./gi, "."],
  ];
  const limpiar = t => TEXTOS.reduce((s, [re, por]) => s.replace(re, por), String(t)).replace(/\.\./g, ".").trim();
  P.secciones.forEach(s => {
    if (NOMBRES[s.nombre]) s.nombre = NOMBRES[s.nombre];
    if (s.tocan) s.tocan = s.tocan.filter(id => id !== "bateria");
    if (s.instrucciones) {
      delete s.instrucciones.bateria;
      for (const k in s.instrucciones) s.instrucciones[k] = limpiar(s.instrucciones[k]);
    }
  });
  if (P.eventos) P.eventos = P.eventos
    .map(e => Object.assign({}, e, { perfiles: (e.perfiles || []).filter(p => p !== "bateria"), texto: limpiar(e.texto) }))
    .filter(e => e.perfiles.length && e.texto);
})();
