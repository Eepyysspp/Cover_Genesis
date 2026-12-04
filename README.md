# Cover de Genesis · Orquesta de Laptops UC + guitarra

Propuesta de obra de Felipe Osorio (Tarea 1). Hub web para interpretar **“genesis”** de Robin Callaway (álbum *i saw an angel in the mirror*, 2024) con la Orquesta de Laptops UC.
Cada integrante abre la página, elige su perfil y toca desde el navegador. No hay que instalar nada.

`index.html` es el **hub de versiones**: desde ahí se elige la versión 1 (`v1.html`), la 2 (`v2.html`) o la 3 (`v3.html` y la app de escritorio).

## Versión 3 (`v3.html` + app de escritorio en `app/`): tocar en red local

La versión 2 tal cual, lista para tocar en conjunto. La **app Genesis** (Electron, para Mac y Windows) corre en cada laptop:

- **Abrir sala (maestro):** esa laptop lleva el reloj de la obra y lo anuncia en la red (Bonjour, `_genesis._tcp`). También elige un instrumento y toca. Con **▶ Iniciar** hay una **cuenta regresiva de 3 s** y todas las laptops parten juntas: el maestro no dice "parte ya" sino "parte a la hora X", y cada laptop mide su diferencia de hora con el maestro (la medición de viaje más corto, repetida cada 10 s). En la prueba, dos laptops quedaron a ~2 ms. El botón **👥** muestra quién está conectado, con qué rol y su retardo de wifi.
- **Unirme a una sala:** la app encuentra sola las salas del mismo router (o se escribe la IP del maestro). El cronómetro lo maneja el maestro. Para que funcione con muchas laptops (probado con 12 clientes simulados), la sala se busca por tres caminos a la vez: Bonjour (preguntando de nuevo cada 3 s), un aviso UDP del maestro cada segundo (puerto 47801) y un barrido directo de la red (puerto 47800).
- **Practicar solo:** sin red, con cronómetro propio.
- No hace falta internet: solo que todas estén en el mismo router (las redes de la universidad suelen aislar a los equipos entre sí). Cada app sirve la página v3 desde su propia copia, así que por el wifi solo viaja el reloj.
- **Final de la mezcla sin saturar:** filtro subsónico, limitador transparente y una protección que es lineal hasta 0,9 (antes una saturación tanh subía ~4 dB y aplastaba cada pico). Pensado para tocar con el volumen del computador al 100 %.
- **Efectos limpios por rol** (fijo, sin botón): los **teclados 1 y 2 y el Teclado líder** suenan limpios para no saturar los parlantes de las laptops; el **bajo, la voz interior y los ambientes** suenan con los efectos de la obra. En los limpios se pone un tope en el propio instrumento, encima de la tabla de efectos, el modo automático, los controles y la guía X/Y, en todas las voces (también en la orquesta de ensayo): distorsión 0, brillo ×0,9 con tope 0,42 en los teclados y 0,6 en los ambientes (en ellos X queda solo como brillo), y un filtro de graves en 110 Hz (lo que un parlante de laptop no da). Sin distorsión algunas voces cambiaban de volumen, así que trae una compensación por rol medida con filtro de laptop: el balance queda a ±1 dB del de la obra. Medido: −3 a −7 dB de agudos sobre 2,5 kHz según la voz. Cada parte de la orquesta de ensayo usa el de su rol; el filtro de graves del final (110 Hz o 38 Hz) va según el rol de la laptop.
- **Contramelodía en pregunta y respuesta (Teclados 1 y 2)**, en vez del Fa pedal largo del Teclado 2, en los mismos 7 lugares. Cada uno sigue con su mitad del arpegio y la contramelodía (toda arriba del arpegio) se turna por compás: el **T1 pregunta en B♭m7** (Fa5–Re♭6, después Re♭6–Fa5) y el **T2 responde en G♭maj7** (Si♭5, después Sol♭5–Fa5); en el Desenlace (solo B♭m7) se turnan compás por medio. Pistas `midi/genesis_contramelodia_T1.mid` y `_T2.mid`; el reparto se arma en `js/v3_obra.js`. En esas partes quedan ≈ 150 notas el T1 y ≈ 165 el T2 (antes 83 y 231). La pista Pedal F queda para la versión 2 y el Ambiente brillo.
- **El Ambiente en vivo suena igual que en 🎧 Orquesta:** quien toca el Ambiente (y el Ambiente brillo) usa el mismo motor que la orquesta de ensayo: el sample de FL en bucle, una voz por cada nota de su pista a la misma altura (el Ambiente, Re♭–Fa una octava arriba del sample; el brillo, el Fa del pedal), la cadena de un teclado "pad" y los efectos de la partitura. Medido: mismo centro de brillo (1630 Hz y 1170 Hz), mismas alturas y mismo reparto por bandas que la orquesta, y casi el mismo volumen que antes en vivo (+1 dB y −0,2 dB), así el balance con los demás roles no cambia. Los controles: Encender/Apagar (entra y sale en ~4 s), **Y = intensidad** (como la guía mueve a la orquesta: con 🤖 Seguir la guía suena idéntico), **X = brillo** alrededor de ese sonido (con el punto en la guía, igual a la orquesta), Volumen y Reverb (al 50 % = como la orquesta). Con el cronómetro andando, donde la pista no tiene notas el ambiente calla, como en la orquesta; detenido, sostiene la última nota (o la raíz del acorde si apagas 🎼 Notas del MIDI).
- **Ambiente sin cambios de golpe:** (1) los sonidos de ambiente (drone, brillo, ruido) se repiten como **bucle sin costura**: se recortan sus bordes disparejos y el final se funde con el principio en 1 s, empalmando donde la onda se parece (antes, cada ~4,7 s había un salto de ~8 dB); (2) al cambiar de acorde o de nota, el sonido **se funde** a la nota nueva en ~3 s en vez de deslizar la altura; (3) al encenderse o apagarse (con la guía) entra y sale en ~4 s, sin volver lento el X/Y; (4) en la orquesta de ensayo el Ambiente **no vuelve a atacar** la misma nota (la pista repetía el Re♭–Fa en 2:31, 2:46, 6:00…: ahí bajaba y volvía a subir), sus notas entran en hasta ~4 s y se van en ~6 s, sigue la intensidad de su guía (baja de a poco de 2:16 a 2:31 y vuelve a crecer hasta 2:46), al saltar a otro punto entra con un fundido de ~5 s y al pausar se apaga despacio.
- **Disposición de la orquesta** en ¿Qué tocas?: un esquema con el público arriba y cada laptop con su número, rol y quién la toca (`P.disposicion` en `js/v3_obra.js`). Tocar una laptop del esquema elige ese rol.
- **Balance de la orquesta medido** (`P.niveles`): con un filtro de parlante de laptop, la melodía quedaba enterrada y la voz interior era lo más fuerte. Ahora: Teclado líder +7,5 dB (adelante), Teclado 2 +4, Teclado 1 0, bajo −7, voz interior −8,5, Ambiente 0, Ambiente brillo −1. Vale igual en la sala y en la orquesta de ensayo.
- **Cierre que se despide de a una (6:00):** antes, en 6:00 se cortaban juntos la contramelodía, el Fa del Ambiente brillo y el arpegio. Ahora la contramelodía termina en 5:56 (la respuesta del T2 acaba en un Fa largo que se apaga), en 6:00 el bajo y la voz interior pasan a un Sol♭ largo y el brillo se apaga despacio, el T2 deja el arpegio en 6:02 y el T1 llega solo al Re♭ de 6:03. **Relevos en el desenlace (5:43–6:00):** los teclados 1 y 2 se turnan por compás: quien no hace la contramelodía toca el arpegio agudo, así ninguno hace las dos cosas a la vez (antes el T2 tenía 39 notas en ese tramo y el T1 16; en toda la obra quedan 315 y 308). Todo baja de volumen **sin escalones** desde 5:43 hasta el final (teclados, ambientes y la entrada del líder, que ya no sube en 6:03). Medido en la orquesta de ensayo: −23 dB en 5:44 → −27 en 6:00 → −30 en 6:03 → −38 en 6:14 → silencio, sin subidas de más de ~1,5 dB. La versión 3 usa `midi/genesis_medio_v3.mid`, `_bajo_v3` y `_pad_v3` (iguales a las de siempre salvo 5:56–6:18); la versión 2 no cambia.
- **🎧 Orquesta de ensayo (tocar junto a la orquesta):** usa el mismo balance, la misma caída suave de ~1 s (también con los sonidos sintetizados) y el mismo final sin saturar; su volumen llega hasta 85 % para que la suma de todas las partes en una laptop no haga trabajar de más al limitador. Incluye el **✨ Ambiente brillo** (sigue la pista Pedal F dos octavas abajo, como en vivo, y su guía de intensidad).
- **El maestro maneja las luces con cualquier rol**: al abrir la sala elige su rol en el esquema (suele ser el Teclado líder; el Ambiente lo puede tocar cualquier músico). Si el maestro toca el Ambiente, las luces siguen lo que hace en vivo; con otro rol, siguen solas la guía X/Y del Ambiente. Con **🖥️ Luces** en la barra del maestro, **🖥️ Ventana de luces (proyector)** en el Ambiente (o la tecla L, o el menú Genesis → Ventana de luces) se abre `luces.html` en otra ventana: si hay una segunda pantalla (el proyector), se abre ahí a pantalla completa. Muestra el color de cada sección, sube y baja con la intensidad (Y) de la guía del ambiente, parpadea con la distorsión (X), destella en cada cambio de acorde y se apaga cuando el ambiente se apaga o la obra termina. En el navegador también funciona (ventana emergente). Doble clic o F: pantalla completa; I: muestra los datos.
- **Abre en silencio:** cada laptop parte con el sonido apagado y el mismo volumen general (80 %); el botón **🔇 Activar sonido** de la cabecera lo enciende, y al lado está el volumen general. Si el maestro inicia y una laptop sigue en silencio, la cuenta regresiva se lo avisa.
- **🔊 Igualar volumen (app, maestro):** con un clic el maestro deja el volumen de la app de toda la orquesta (la laptop maestro incluida) en el nivel de la sala, y enciende el sonido de las que lo tenían apagado (que se elige en **👥 Sala**, donde también se ve el volumen de cada laptop y si tiene el sonido apagado). Cada laptop solo tiene que estar con el volumen del computador al 100 %. Las que se unen después reciben el mismo nivel.
- **Nivel de referencia por rol** en un solo lugar: `P.niveles` en `js/v3_obra.js` (dB; 0 = como suena ahora, −3 más suave, +3 más fuerte). Se ajusta en el ensayo con el sistema de sonido de la sala y vale para la página, la app y la orquesta de ensayo. El volumen del computador va aparte: fijarlo igual en todas las laptops.
- **Teclado MIDI USB** para los teclados (y el teclado líder): la nota que tocas suena tal cual, con ← → para cambiar de octava. Un teclado MIDI no tiene el límite de teclas simultáneas de los teclados de notebook.
- En el navegador (`v3.html`), sin la app, cada laptop tiene su propio cronómetro; con `python servidor.py` funciona en red como la versión 2 (con cuenta regresiva y sala).

**Armar la app:** en `app/`, `npm install` y `node construir.js` → `dist/Genesis-mac-arm64.zip`, `Genesis-mac-x64.zip` y `Genesis-windows-x64.zip` (para probar: `npm start`). Las descargas del hub apuntan a la última *release* de GitHub con esos nombres. La app no está firmada por Apple: la primera vez, en cada Mac, *Ajustes del Sistema → Privacidad y seguridad → Abrir igualmente*; en Apple Silicon, si dice que está dañada, una vez en Terminal: `xattr -cr /Applications/Genesis.app && codesign --force --deep -s - /Applications/Genesis.app`.

## Versión 2 (`v2.html`): interfaz simple

Una interfaz hecha desde cero a partir del feedback del ensayo. Usa la misma partitura, los mismos sonidos de FL Studio y las mismas pistas MIDI que la versión 1, que sigue disponible en `v1.html`.

- **Una pantalla por rol.** A la izquierda, lo esencial: si tocas o no, cuánto falta para entrar, la sección, el acorde de ahora y el que viene. A la derecha, el instrumento.
- **Teclados para improvisar.** Se puede tocar cualquier nota.
  - Las notas del acorde actual se marcan con su color y la raíz con un punto.
  - Las notas de la escala de Re♭ quedan claras, y las que están fuera de la escala (disonancia) quedan rayadas.
  - También se marcan las notas de tu pista MIDI y las del acorde que viene.
- **Glissando entre acordes.** Las notas que mantienes no tienen que soltarse a tiempo: al cambiar el acorde se deslizan solas y llegan justo con el acorde nuevo. Puedes elegir entre tres comportamientos:
  - se deslizan a la nota del acorde más cercana;
  - se mueven junto con el acorde, conservando la disonancia;
  - se quedan donde están.
- **Pantalla del teclado en pasos.** 1 Sonido · 2 Tocar · 3 Efectos. Cada nota suena mientras se mantiene apretada su tecla (no hay notas fijas ni acorde automático). El sonido de todos los teclados es **Square Woof** (FL Studio), también en la orquesta: se usa la muestra (Re♭2 o Re♭3) más cercana a su registro, con el volumen igualado al sample que tenía antes cada teclado. Lo que pasa cuando cambia el acorde (glissando) se ajusta en una ventana que abre el botón 🎚️ Cambio de acorde. *Cómo tocar* tiene tres modos: 🎹 **Normal** (suena mientras aprietas), 📌 **Notas fijas** (un toque enciende y otro apaga) y 🎶 **Acorde automático** (suena el acorde de la partitura y cambia solo). Sobre el piano, una línea dice qué notas suenan y adónde se deslizará cada una en el próximo cambio. Las teclas solo se marcan en rosado: rosado oscuro = las notas que pide tu parte ahora, rosado = la que estás tocando, y un punto en la próxima nota que toca tu parte (sin grises ni leyenda). El botón **? Cómo funciona** (o la tecla `?`) abre una ayuda con los modos y los atajos; se abre sola la primera vez.
- **Piano en carriles, en la fila A.** Cada teclado tiene una tecla ancha por nota, en la fila A S D F G H J K L Ñ, de grave a agudo: todas las notas que pide su parte y, para completar hasta 10, notas de la escala de la obra (Re♭ mayor), un poco más apagadas, para improvisar (primero las que caen entre sus notas, después alternando una más grave y una más aguda). Cada tecla muestra su nota y su letra. Los números no tocan notas: ← → mueven de octava; Esc suelta todo.
- **Teclados 1 y 2 se reparten el arpegio** (partitura → `midi.reparto`): la línea de la pista Medio se divide por altura. El teclado 1 toca las graves (Re♭4, Fa4, Sol♭4) y el teclado 2 las agudas (La♭4, Si♭4, Do5, Re♭5) más su pedal en Fa5, así se van alternando. La orquesta, las notas que caen y la guía usan este reparto.
- **🎼 Notas que caen** (como osu!mania): sobre el piano caen las notas de tu parte del arreglo y hay que tocarlas cuando llegan al piano; el largo es cuánto mantenerlas. Las líneas con nombre marcan los cambios de acorde y, en la v3, unas líneas finas sin texto del color de la sección marcan el pulso (cada tiempo a 130 BPM, más marcada al empezar el compás), también durante la improvisación. Cada nota tocada a tiempo se pone verde (Perfecto o Bien) y las que se pasan quedan grises; arriba se cuentan aciertos, fallos y racha. Se puede apagar y tiene tres velocidades.
- **Batería.** Usa el kit de FL, la batería sintetizada o la base 808. Los ritmos siguen el cronómetro, y 🤖 *Pista MIDI* toca sola la batería del arreglo.
- **Teclado líder.** En la versión 2 la guitarra pasa a ser un teclado más: el **Teclado líder** toca la melodía (pista Melodía) con Square Woof y funciona igual que los otros (piano de 10 teclas en la fila A con notas libres, notas que caen, cambio de acorde y efectos automáticos, que siguen la fila `guitarra` de la tabla: fuzz → distorsión, tono → brillo). En la orquesta también suena con Square Woof. La versión 1 y `guitarra.html` siguen teniendo la guitarra.
- **Sin batería.** La versión 2 no tiene batería: ni como rol ni en la ventana 🎧 Orquesta. (La versión 1 sigue teniéndola.)
- **Ambientes.** La versión 2 tiene dos ambientes en la lista principal: **Ambiente** (base grave) y **Ambiente brillo**. Los ambientes extra Ruido y Pulso se quitaron.
- **Obra larga (6:18), en espejo.** Intro → Desarrollo → Outro · Medios → Outro · Dos líneas → Dos líneas 2 → Medios 2 → Desarrollo 2 (al revés) → **Improvisación** (1:00, 32 compases) → Intro 2 (al revés: Pedal F → Platillos y distorsión → Guitarra y teclados; sin Ritmo ni Distorsión ambiente) → Desenlace (Sin batería → G♭maj7 → Re♭ de 8 compases, que se apaga despacio). En la mitad espejo los presets de efectos van al revés (lo que subía, baja); en la improvisación van y vienen entre el desarrollo y Dos líneas cada 8 compases. La improvisación es una sección `libre: true`: no caen notas (se ve una franja IMPROVISA) y la orquesta sigue con pad, bajo y ambiente. Las pistas MIDI se rearmaron por compases con el mismo orden.
- **Puente hacia el desenlace.** De Intro 2 · Guitarra y teclados se pasa directo al desenlace: en sus últimos 4 compases los efectos bajan en línea recta hacia los del desenlace (volumen, distorsión, reverb), la melodía se despide bajando su volumen y la guía X/Y de los ambientes también va en línea recta. Hay un aviso «baja de a poco» 4 compases antes.
- **Transiciones progresivas.** Los efectos automáticos y la guía X/Y de los ambientes ya no saltan de un bloque al otro: cada valor es el promedio de la tabla en una ventana de 4 compases (≈ 7 s) centrada en el cambio, o sea que empieza 2 compases antes y termina 2 después. Vale para todas las partes. Cerca del inicio y del final la ventana se achica, así el fade final sí llega a 0.
- **Teclado 4 = voz interior.** A la par del teclado 3 (mismo ritmo: una nota por compás) pero en otra voz: Fa sobre B♭m7 y Sol♭ sobre G♭maj7 (la nota que se mueve dentro del pad; `midi.reparto["teclado-4"]` = pista Pad, notas 53 y 54). En la orquesta el teclado 4 también toca solo esa voz.
- **🎧 Orquesta.** Sirve para ensayar: el botón abre una ventana donde se enciende la orquesta, se elige qué partes suenan (con atajos *Todos*, *Ninguno*, *Solo la base* y *Todos menos yo*) y con qué sample toca cada una (cualquier sample de FL, el sintetizado, y para la batería también la base 808). Tu propio rol viene apagado. Si un sample está muy lejos del registro de la parte, se toca en otra octava para no deformarlo, y su volumen se iguala con el sample original. La elección se guarda en el navegador. Dos botones cambian los sonidos de todos a la vez: **🎛️ FL Studio** (los samples de la partitura) o **🧪 Sintetizados en el navegador**.

### Cronómetro en red (`servidor.py`)

Para que todas las laptops compartan el mismo cronómetro sin internet:

1. Conecta todas las laptops a la misma red (wifi o router).
2. En una laptop, la del director, corre `python servidor.py` desde la carpeta de la obra. Solo necesita Python 3. Si Windows pregunta por el firewall, permite el acceso en redes privadas.
3. El programa muestra una dirección, por ejemplo `http://192.168.0.12:8000/v2.html`, que todas las laptops abren.
4. El director entra como **⏱️ Cronómetro** para iniciar, pausar y saltar entre secciones. Las demás pantallas siguen el cronómetro solas, con unos pocos milisegundos de diferencia.

Si una laptop quiere ensayar aparte, usa *Practicar solo*. Sin el servidor (GitHub Pages o abriendo el archivo directamente), cada laptop tiene su propio cronómetro.

## Perfiles (dotación de la propuesta)

| Perfil | Rol |
|---|---|
| 🎸 Guitarra | La melodía (pista MIDI Melodía): entra en 0:18, solo en 1:17, cierre en 2:48. Real o sintetizada; con guitarra real, la página sirve para el reloj, las entradas y las luces. |
| 🥁 Batería | Pads y patrones. **Sin platillos** (W) y **con platillos** (E) son el ritmo de la pista MIDI, con su crash al inicio de sección; **pulso** y **muro** son extras. Puede manejar las luces. |
| 🎹 Teclados medios/altos 1 y 2 | El 1 toca el arpegio medio (pista Medio). El 2 toca el pedal agudo en Fa (pista Pedal F): 0:40–1:17 y 2:16–2:48. |
| 🎹 Teclados bajos/medios 1 y 2 | El 1 toca la raíz de cada acorde (pista Bajo). El 2 toca la voz interior a la par del bajo: Fa / Sol♭, una nota por compás (de la pista Pad). |
| 🌊 Ambiente · teclados bajos permanentes | La 1.ª línea grave que se sostiene. X = distorsión, Y = volumen. Controla los colores (de azul a rojo). |
| 🌫️✨💠 Ambientes extra (opcionales) | Si hay integrantes extra: ruido, brillo y pulso, con colores. Se ocultan con `ocultar` en la partitura. |
| 🎼 Pistas MIDI · Multipista (opcional) | Todas las pistas MIDI del arreglo a la vez, cada una con su sonido: silenciar, solo, bucles, reverso, cruce. Para ensayar o remezclar en vivo. |

Cada pantalla muestra **▶ TOCAS / ⏸ SILENCIO**, cuánto falta para entrar o parar, una barra de carga de la sección y las instrucciones.
Los teclados tienen control de **distorsión**. Guitarra y batería tienen botón de **luces** para proyectar colores si no hay integrantes extra.

## Cómo se usa en un ensayo

1. Abre `v1.html` (o el hub `index.html` → Versión 1), o la página publicada en GitHub Pages.
2. *(Opcional)* Elige una **hora de inicio común**. Todas las laptops parten a esa hora usando su propio reloj, así que conviene que los relojes estén sincronizados con internet (en Windows/macOS lo están por defecto).
3. Cada integrante elige su perfil y presiona **Activar audio y entrar**.
4. Sin hora común, cualquiera puede usar **▶ Iniciar ahora**. Para practicar, usa **Ir a sección** o haz clic en la línea de tiempo.

## Editar la obra: `js/partitura.js`

Es el único archivo que hay que tocar para adaptar la obra:

- `bpm`, `compas`, `duracion`
- `ocultar`: perfiles que no se muestran en el hub
- `secciones`: para cada sección, su `nombre`, `inicio` ("m:ss"), `acordes`, `compasesPorAcorde`, `colores` (uno por acorde), `tocan` (quién toca) e `instrucciones` por perfil
- `eventos`: avisos que aparecen en pantalla en un tiempo dado
- `sonidos`: archivos de la carpeta `sonidos/` que reemplazan los sintetizados por defecto
- `midi`: las pistas MIDI (`pistas`) y cuál toma cada perfil al entrar (`porPerfil`)
- `guiaXY`: dónde debe ir el punto X/Y de los ambientes en cada momento

Claves para `tocan`, `instrucciones` y `eventos`: `todos`, `guitarra`, `bateria`, `teclados`, `teclados-altos`, `teclados-bajos`, `teclado-1`…`teclado-4`, `ambiente`, `ambiente-principal`, `ambiente-extra`, `ambiente-1`…`ambiente-4`.
Cada músico ve las instrucciones de "todos", las de su grupo y las propias.

> La estructura (Intro / Desarrollo / Outro, 13 partes) y la dotación salen de la propuesta. El tempo (130 BPM) y los acordes (B♭m7 ↔ G♭maj7, resolución en D♭) se midieron en la grabación, y los tiempos de la propuesta se ajustaron al inicio de compás más cercano.
> La intro es **alargable**: el ambiente puede empezar antes y el director inicia el reloj cuando quiera seguir.

## Practicar con la orquesta

Cada perfil tiene un panel **🎧 Practicar con la orquesta**. Al activarlo, los demás instrumentos suenan con sus pistas MIDI (la de `midi.porPerfil` de cada uno), sincronizados con el reloj. Tú tocas tu parte encima.
Cada instrumento usa por defecto el mismo sonido que su página (`sonidos` de la partitura, hoy los de `sonidos/fl/`). La guitarra toca el acorde grabado que corresponde a ese momento de la obra, y los ambientes repiten su loop mientras dura la nota. Si un archivo no carga, ese instrumento usa su sonido sintetizado.

**Guía de cada perfil.** Las entradas y silencios (`tocan`), la guía en rosado del piano, los botones de acordes y la línea "🎼 ahora / luego" salen de la pista MIDI de cada perfil (`midi.porPerfil`). Si cambias una pista o el reparto, vuelve a revisar `tocan` en la partitura.

**Efectos automáticos.** La tabla `efectos` de la partitura dice, para cada parte, la distorsión, filtro, reverb y volumen de cada teclado, el fuzz/tono de la guitarra y el volumen/reverb/saturación de la batería (con subidas y fundidos). En "Practicar con la orquesta" se aplican solos (botón 🎛️ Efectos automáticos; los ambientes siguen su guía X/Y). En la página de cada perfil, el mismo botón mueve sus controles; si tocas un control, se desactiva.

**Batería.** Muestras con capas por intensidad y dos tomas que se alternan (`sonidos/fl/bateria/`), un bus con saturación y compresión, y la pista MIDI con acentos, pequeñas variaciones humanas, redobles antes de cada parte y crash al llegar. Los patrones W/E suman el crash y los redobles del MIDI cuando corre el reloj.

**Sonidos a elegir.** Cada teclado tiene un selector **Sonido**: el de la partitura (FL), los del `catalogo` de la partitura (hoy **Square Woof** de FLEX) o el sintetizado. En "Practicar con la orquesta" cada teclado tiene el mismo selector en su fila. La elección se guarda en el navegador.

- **Según la partitura**: cada instrumento entra y calla como dice `tocan` en cada sección. Cada fila muestra en vivo **▶ toca / ⏸ calla**. **Todo el arreglo** hace sonar todas las pistas siempre.
- Cada instrumento se puede activar o desactivar y tiene su propio volumen. Hay atajos: **Todos**, **Base: batería + bajos** y **Ninguno**, más un volumen general.
- Tu propia parte aparece apagada; puedes encenderla para escucharla de referencia. Los ambientes extra (opcionales) parten apagados.
- Parte y para con el reloj de la obra. Para practicar un tramo, elige la sección en «Ir a sección…» y presiona **▶ Iniciar ahora**. Las notas largas que ya venían sonando (como el drone del ambiente) entran aunque partas a la mitad.
- Lo que elijas queda guardado en el navegador para tu perfil.

## Batería: 808 · base distorsionada (reinterpretación)

En la página de batería, **Sonido** permite elegir **Batería (FL)**, **Batería sintetizada** o **808 · base distorsionada**. En "Practicar con la orquesta", la fila de la batería tiene el mismo selector.

La base no es un kit: es una **nota grave larga y saturada** (un 808 sostenido) que hace de base de la pieza. Se toca como el ambiente.

- **X = distorsión, Y = intensidad.** <kbd>Espacio</kbd> enciende y apaga.
- La nota **sigue sola el bajo de cada acorde** (B♭, G♭, D♭).
- **Ataque**, para elegir cómo se articula:
  - *Golpe en cada acorde*: un golpe de 808 al cambiar de acorde, y la nota se desliza a la nueva.
  - *Golpe en cada compás*.
  - *Continuo*: un drone que solo se desliza.
- Los golpes caen justo a tiempo: se agendan en el reloj de audio antes del cambio.
- El **anillo guía** y 🤖 *Seguir la guía sola* (<kbd>G</kbd>) siguen `guiaXY.bateria` de la partitura. Calla donde calla la batería, crece en la intro, queda casi limpia en el solo y llega al rojo en el muro y el clímax.
- En la orquesta la base usa esa misma guía si 🎛️ *Efectos automáticos* está activo.
- Además del grave tiene un camino paralelo saturado en los medios, así que se oye también en parlantes de laptop.

## Guitarra real: partitura y tablatura

`guitarra.html` tiene la parte de la guitarra eléctrica en partitura y tablatura. Se puede escuchar con cursor, a menor velocidad y con metrónomo, e imprimir o guardar como PDF.

- El **compás 1 es el 0:00** del reloj de la obra, así que los números de compás coinciden con la página de cada perfil.
- En el perfil Guitarra, el panel **📄 Tu parte** muestra la misma partitura en una línea que sigue el reloj y marca el compás actual.
- La parte está en `js/guitarra_parte.js`, en formato alphaTex. Es una parte propia sobre los acordes de la obra (arpegios, muro y líneas solistas), no una transcripción de la melodía de la grabación.
- PDF listo para imprimir: `partituras/guitarra_genesis.pdf`.
- La dibuja [alphaTab](https://alphatab.net) (MPL 2.0), incluido en `lib/alphatab/` para que funcione sin internet.

## Pistas MIDI

Las pistas del arreglo están en `midi/` (melodía, medio, pad, bajo, pedal F, ambiente y batería). Están a 130 BPM y empiezan en 0:00, así que calzan con el reloj de la obra.
Cada perfil tiene abajo un panel **🎼 Pistas MIDI** para tocar una pista con **su propio instrumento**: los controles del perfil (filtro, distorsión, fuzz, X/Y del ambiente) también la afectan. Cada perfil parte con una pista (`midi.porPerfil` en la partitura), pero se puede elegir cualquiera.

**Modos**
- **Seguir la obra** (`M`): la pista suena alineada con el reloj. Si el reloj está detenido, corre sola desde la posición de práctica.
- **Pulsar en orden** (`N`): tú pones el ritmo. Cada pulsación toca la nota o el acorde siguiente de la pista.
- **Pulsar lo que suena** (`N`): cada pulsación toca lo que la pista tiene sonando en ese momento de la obra.

**Transformaciones** (se pueden combinar)
- **Bucle** (`C`): repite ¼, ½, 1, 2 o 4 compases de lo que está sonando. Al quitarlo, la pista vuelve a donde estaría la obra.
- **Velocidad** ½ · ×1 · ×2, y **⟲ Sincronizar** para volver a alinear con el reloj.
- **Reverso** (`I`): lee cada compás (o el bucle) de atrás hacia adelante.
- **Espejo**: invierte la melodía (lo que sube, baja) sin salir de Re♭ mayor.
- **Arpegio** ↑/↓: separa los acordes en semicorcheas.
- **Ajustar al acorde**: lleva cada nota a la nota más cercana del acorde actual de la partitura. Sirve para que el bucle, la velocidad o el espejo sigan calzando con la armonía.
- **Cruce**: usa el ritmo de otra pista con las notas de la tuya. Por ejemplo, el bajo con el ritmo de la batería. Una pista de batería tocada en un teclado toca las notas del acorde actual.
- **Transponer**, **Densidad** (deja caer notas al azar), **Eco**, **Desfase** (como el de teclado 2 en 1:54), **Humanizar** y **Volumen MIDI**.

**Ambientes**: el panel X/Y está fusionado con las pistas MIDI.
- El sonido del ambiente (drone, loop, brillo o pulso) toma las **notas de su pista MIDI** en vez de solo la raíz del acorde. El botón 🎼 *Notas del MIDI* lo desactiva.
- Un **anillo guía** en el recuadro marca dónde poner el mouse en cada momento (X = distorsión, Y = intensidad). La línea punteada muestra hacia dónde va en los próximos segundos, y el anillo se pone verde cuando estás en el punto. Bajo el recuadro aparecen consejos (→ más distorsión, ↓ más suave, silencio…).
- 🤖 *Seguir la guía sola* (`G`) mueve el punto solo y enciende o apaga en los silencios. Si mueves el mouse o las flechas, vuelves a tomar el control.
- La guía se edita en `guiaXY` de la partitura: una lista de `[tiempo, X, Y]` por perfil o grupo.

**Extras**: cargar un `.mid` propio (cada pista del archivo aparece en la lista) y enviar las notas a un **puerto MIDI externo** (Pure Data, un DAW o un sintetizador; en Windows se puede usar loopMIDI). La batería sale por el canal 10.

Si agregas o cambias un `.mid`, decláralo en `midi.pistas` de la partitura y corre `python midi/empaquetar.py`. Así funciona también abriendo la página sin servidor.

## Atajos de teclado

| Perfil | Teclas |
|---|---|
| Guitarra | `Espacio` rasgueo ↓ · `B` rasgueo ↑ · `1`–`9` acordes · `L` sostener · `Esc` apagar · `V` luces |
| Batería | `A S D F G H` pads · `Q` pulso · `W` sin platillos · `E` con platillos · `R` muro · `0` ninguno · `V` luces. En 808 · base: `Espacio` encender/apagar · flechas X/Y · `G` seguir la guía sola |
| Teclados | `A W S E D F T G Y H U J K O L P Ñ` piano · `Z`/`X` octava · `1`–`9` mantener acordes |
| Ambientes | `Espacio` encender/apagar · flechas mueven X/Y · `G` seguir la guía sola · `F` destello · `V` pantalla completa |
| Pistas MIDI (todos) | `M` reproducir/detener · `N` pulsar · `C` bucle · `I` reverso |

## Publicar en GitHub Pages

1. Sube esta carpeta al repositorio (`Cover_Genesis`).
2. En **Settings → Pages**, elige *Deploy from a branch*, rama `main`, carpeta `/ (root)`.
3. Queda publicado en `https://eepyysspp.github.io/Cover_Genesis/`.

El sitio es HTML, CSS y JavaScript puros. No necesita compilarse, y el archivo `.nojekyll` evita que GitHub lo procese.
Para probarlo en tu computador, abre `index.html` (el hub) en Chrome. Para cargar sonidos desde `sonidos/` mediante la partitura hace falta un servidor local, por ejemplo `python -m http.server`.

## Estructura

```
index.html        Hub de versiones (css/hub.css)
v1.html           Versión 1: perfiles, hora común y partitura general
tocar.html        Página de control de cada perfil (?p=guitarra, ?p=teclado-2, …)
v2.html           Versión 2: interfaz simple (js/v2.js, js/v2_reloj.js, css/v2.css)
v3.html           Versión 3: la 2 + red local, limitador y MIDI (js/v3.js, js/v3_reloj.js, js/v3_obra.js, css/v3.css)
luces.html        Ventana de luces de la versión 3 para el proyector (js/v3_luces.js)
app/              App de escritorio de la versión 3 (Electron): main.js, preload.js, ui/inicio.html, construir.js
servidor.py       Cronómetro en red para las versiones 2 y 3 en el navegador (python servidor.py)
guitarra.html     Partitura y tablatura de la guitarra real (leer, escuchar, imprimir)
js/partitura.js   ← la obra: tempo, secciones, acordes, colores, instrucciones
js/comun.js       Perfiles, tiempos y acordes
js/audio.js       Síntesis de los instrumentos (Web Audio) y sampler
js/midi.js        Pistas MIDI: lector, reproductor sincronizado y modos creativos
js/pistas_midi.js Los .mid empaquetados (lo genera midi/empaquetar.py)
js/tocar.js       Interfaz, reloj y controles
js/guitarra_parte.js  La parte de guitarra real (alphaTex) y su guía por sección
js/guitarra_vista.js  Dibuja esa parte con alphaTab y la hace seguir el reloj
lib/alphatab/     alphaTab 1.8.4 (MPL 2.0), fuente Bravura (OFL) y soundfont Sonivox (Apache 2.0)
css/estilo.css    Estilos
midi/             Pistas MIDI del arreglo + empaquetar.py
sonidos/          Sonidos propios (sonidos/extraidos/ no se publica: ver sonidos/LEEME.md)
```
