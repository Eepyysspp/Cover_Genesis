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
  // Cierre (versión 3): en 6:00 las voces ya no cortan todas juntas; se despiden de a una (ver más abajo, "CIERRE").
  // Las pistas Medio, Bajo y Pad de la versión 3 son las mismas de siempre salvo los compases 194–197 (5:56–6:03).
  const V3_MIDI = { medio: "midi/genesis_medio_v3.mid", bajo: "midi/genesis_bajo_v3.mid", pad: "midi/genesis_pad_v3.mid" };
  if (P.midi) {
    P.midi.pistas = (P.midi.pistas || []).map(x => V3_MIDI[x.id] ? Object.assign({}, x, { archivo: V3_MIDI[x.id] }) : x);
    P.midi.pistas = P.midi.pistas.concat([
      { id: "contra1", nombre: "Contramelodía T1 (pregunta)", archivo: "midi/genesis_contramelodia_T1.mid", preset: "lead" },
      { id: "contra2", nombre: "Contramelodía T2 (respuesta)", archivo: "midi/genesis_contramelodia_T2.mid", preset: "lead" },
    ]);
    const atras = { 77: 0.55, 78: 0.55, 82: 0.55, 85: 0.55 };   // la contramelodía, un poco atrás del arpegio
    P.midi.reparto = Object.assign({}, P.midi.reparto, {
      // contra1 / contra2 son "propias": van enteras a ese teclado (en el desenlace contra1 trae también el arpegio agudo
      // de los compases en que el teclado 2 hace la contramelodía; esas notas ya no están en la pista Medio de la v3)
      "teclado-1": { pistas: ["medio", "contra1"], propias: ["contra1"], notas: [61, 65, 66, 77, 85], volumen: atras },          // arpegio Re♭4 Fa4 Sol♭4 + Fa5 Re♭6
      "teclado-2": { pistas: ["medio", "contra2"], propias: ["contra2"], notas: [68, 70, 72, 73, 77, 78, 82, 85], volumen: atras },  // arpegio La♭4–Re♭5 + Sol♭5 Si♭5 (Fa5 Re♭6)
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
    "5:43.38": ["RELEVOS con el teclado 2, un compás cada uno: en tus compases haces la contramelodía (Fa–Re♭ arriba: 5:43, 5:47, 5:51, 5:54) y en los de él tomas el arpegio agudo (La♭, Si♭, Do, Re♭: 5:45, 5:49, 5:53, 5:56). Desde 5:58 el arpegio es tuyo. Nunca las dos cosas a la vez. Cada vez más suave.",
                "RELEVOS con el teclado 1, un compás cada uno: cuando él hace la contramelodía, tú haces el arpegio agudo (5:43, 5:47, 5:51, 5:54); en tus compases respondes con la contramelodía y el arpegio lo toma él (5:45, 5:49, 5:53, 5:56). Tu última respuesta (5:56) termina en un Fa largo que dejas apagarse. Cada vez más suave."],
    "6:00.00": ["Sigue el arpegio sobre G♭maj7 (Sol♭ y Fa) cuando el teclado 2 ya se fue, y llega solo al Re♭ de 6:03.", "Arpegio sobre G♭maj7 (Si♭ y Re♭) hasta 6:02 y silencio: te despides antes que el teclado 1."],
  };
  P.secciones.forEach(s => {
    const c = CONTRA[s.inicio]; if (!c || !s.instrucciones) return;
    if (c[0] && s.instrucciones["teclado-1"]) s.instrucciones["teclado-1"] = c[0];
    if (c[1] && s.instrucciones["teclado-2"]) s.instrucciones["teclado-2"] = c[1];
  });
  /* CIERRE: las voces se despiden de a una y todo baja de volumen sin escalones desde 5:43 hasta el final.
       5:56  la contramelodía termina (respuesta del teclado 2 con un Fa largo)
       6:00  el bajo y la voz interior pasan a un Sol♭ largo; el Ambiente brillo se apaga despacio
       6:02  el teclado 2 deja el arpegio
       6:03  el teclado 1 llega solo al Re♭; entra el líder, suave, dentro del decrescendo */
  const s600 = P.secciones.find(s => s.inicio === "6:00.00");
  if (s600) Object.assign(s600.instrucciones, {
    todos: "G♭maj7 dos compases: las voces se despiden de a una (bajo y voz interior, después el teclado 2; el teclado 1 llega al final) y todo sigue bajando de volumen.",
    "teclado-3": "Sol♭ largo (dos compases), suave.",
    "teclado-4": "Sol♭ largo (dos compases), suave.",
    "ambiente-3": "Apaga despacio: el Fa se va solo.",
  });
  const s603 = P.secciones.find(s => s.inicio === "6:03.69");
  if (s603) s603.instrucciones.guitarra = "Últimas notas, lentas y SUAVES (dentro del decrescendo): Re♭–Mi♭–Re♭.";
  if (P.eventos) {
    P.eventos = P.eventos.filter(e => !(e.t === "5:55.00" && (e.perfiles || []).includes("teclado-2")));
    P.eventos.push({ t: "5:51.31", perfiles: ["teclado-2"], texto: "En 5 s: última respuesta, Fa largo" },
                   { t: "5:55.00", perfiles: ["teclado-3", "teclado-4"], texto: "En 5 s: Sol♭ largo" },
                   { t: "5:55.00", perfiles: ["ambiente-3"], texto: "En 5 s: apaga despacio" });
    const seg = t => String(t).split(":").reduce((a, x) => a * 60 + parseFloat(x), 0);
    P.eventos.sort((a, b) => seg(a.t) - seg(b.t));
  }
  // Decrescendo continuo (más marcado que antes): de 5:43 al final, sin quedarse plano y sin subir cuando entra el líder
  if (P.efectos) {
    const f = d => P.efectos.find(e => e.desde === d), mezclar = (d, o) => { const e = f(d); if (e) for (const k in o) e[k] = Object.assign({}, e[k], o[k]); };
    // el líder (id "guitarra") no toca entre 5:43 y 6:03, pero su volumen se fija igual: los efectos se suavizan con una
    // ventana de ~7 s, y si ahí valiera 1 (sin dato) entraría en 6:03 más fuerte de lo pedido.
    mezclar("5:43.38", { teclados: { vol: [0.6, 0.32] }, "teclado-3": { vol: [0.75, 0.4] }, "teclado-4": { vol: [0.65, 0.35] }, guitarra: { vol: 0.3 } });
    mezclar("6:00.00", { teclados: { vol: [0.32, 0.24] }, "teclado-3": { vol: [0.4, 0.3] }, "teclado-4": { vol: [0.35, 0.27] }, guitarra: { vol: 0.3 } });
    mezclar("6:03.69", { teclados: { vol: [0.24, 0.12] }, "teclado-3": { vol: [0.3, 0.15] }, "teclado-4": { vol: [0.27, 0.13] }, guitarra: { vol: [0.3, 0.17] } });
    mezclar("6:11.08", { teclados: { vol: [0.12, 0] }, "teclado-3": { vol: [0.15, 0] }, "teclado-4": { vol: [0.13, 0] }, guitarra: { vol: [0.17, 0] } });
  }
  // Las guías X/Y de los ambientes también bajan sin subir en el desenlace (el brillo subía en 5:43). Y = intensidad.
  if (P.guiaXY) {
    const poner = (clave, ys) => { const g = P.guiaXY[clave]; if (g) g.forEach(p => { if (ys[p[0]] != null) p[2] = ys[p[0]]; }); };
    poner("ambiente-principal", { "5:43.38": 0.45, "6:00.00": 0.36, "6:03.69": 0.27, "6:11.08": 0.15 });
    poner("ambiente-extra",     { "5:43.38": 0.42, "6:00.00": 0.28, "6:03.69": 0.2, "6:11.08": 0.12 });
  }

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
