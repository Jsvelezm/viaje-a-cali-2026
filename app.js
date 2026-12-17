'use strict';

const STORAGE_KEYS = {
  checks: 'cali-2026-checks',
  plan: 'cali-2026-personal-plan-v1',
  custom: 'cali-2026-custom-activities-v1',
  budget: 'cali-2026-budget-v1',
  weights: 'cali-2026-weights-v1'
};

const $ = (id) => document.getElementById(id);
const money = (n) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(Math.round(n));
const maps = (q) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
const link = (url, label) => '<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + label + ' ↗</a>';

const C = {
  feria: '#d85b37',
  deporte: '#795c9f',
  naturaleza: '#267b62',
  cultura: '#366f80',
  descanso: '#8c8174',
  gastronomia: '#bd7c23'
};

const activities = {
  arrive: { name: 'Llegada a Cali', desc: 'Check-in, cena y traslado al alojamiento. No asignamos hora de llegada.', cat: 'descanso', loc: 'Alojamiento' },
  salsa: { name: 'Salsa de bienvenida', desc: 'Cali se viste de Salsa (Diamante de Béisbol) si alcanzas a entrar y hay boletas; alternativa: cena y descanso.', cat: 'feria', loc: 'Diamante de Béisbol Cali', status: 'Fecha publicada · hora por verificar', paid: 'Paga / opcional' },
  barrio: { name: 'Salsa en el Barrio Obrero', desc: 'Acércate a la tradición salsera solo si la actividad sigue y es viable llegar; si no, descansa.', cat: 'feria', loc: 'Barrio Obrero Cali', status: 'Fecha publicada · hora por verificar', paid: 'Gratis en Aguelulo' },
  dinner: { name: 'Cena típica caleña', desc: 'Marranitas, aborrajados, lulada o un plato vallecaucano.', cat: 'gastronomia', loc: 'San Fernando Cali' },
  garden: { name: 'Jardín Botánico de Cali', desc: 'Senderos y flora nativa. Entrada adulta nacional publicada: $23.000; horario regular 9–15 h, jueves a domingo.', cat: 'naturaleza', loc: 'Jardín Botánico de Cali Carrera 2 Oeste 21-121', status: 'Horario habitual · confirmar temporada', paid: 'Paga' },
  lunch: { name: 'Almuerzo y pausa', desc: 'Come y recarga energía; deja margen para los desplazamientos.', cat: 'descanso' },
  gato: { name: 'Gato del Río', desc: 'Esculturas y paseo breve junto al río Cali; termina con almuerzo cerca del centro.', cat: 'cultura', loc: 'Gato del Río Cali', paid: 'Gratis' },
  community: { name: 'Comunidad de parkour (opcional)', desc: 'Contacta a Sifakas antes del viaje; solo haz un encuentro breve si pueden antes del concierto. Si convocan a las 15:00, descártalo para llegar a tiempo al estadio.', cat: 'deporte', loc: 'Cali Colombia', status: 'Por coordinar' },
  super: { name: 'Súper Concierto', desc: 'Salsa, vallenato, pop y música popular. Puertas 16:00; inicio 17:00 oficial. Hora de finalización no publicada.', cat: 'feria', loc: 'Estadio Olímpico Pascual Guerrero Cali', status: 'Inicio confirmado', paid: 'Paga' },
  wild: { name: 'Wild House · parkour indoor', desc: 'Visita obligatoria: entrenamiento técnico en gimnasio con orientación local; confirma clase suelta u open gym y horario navideño.', cat: 'deporte', loc: 'Wild House Centro Deportivo Especializado Dg 23 17 A 34 Cali', status: 'Obligatoria · por reservar', paid: 'Tarifa por confirmar' },
  carnival: { name: 'Carnaval de Cali Viejo', desc: 'Comparsas, vestuarios, danza, teatro y memoria caleña. Calle 25; consultar recorrido y hora definitiva.', cat: 'feria', loc: 'Calle 25 Carrera 10 Cali', status: 'Fecha oficial · hora pendiente', paid: 'Gratis' },
  aguelulo: { name: 'Aguelulo del Barrio Obrero', desc: 'Fiesta popular, salsa y baile con la comunidad caleña. Priorízalo si el Carnaval deja margen.', cat: 'feria', loc: 'Barrio Obrero Cali', status: 'Fecha oficial · hora pendiente', paid: 'Gratis' },
  salsaMuseum: { name: 'Museo de la Salsa (opcional)', desc: 'Historia, fotos, memoria musical. Visita solo si hay apertura y no coincide con el Carnaval.', cat: 'cultura', loc: 'Museo de la Salsa Barrio Obrero Cali', status: 'Por confirmar' },
  jam: { name: 'Parkour Jamundí · Parque Extremo Xamundí', desc: 'Parque urbano con módulos diseñados para disciplinas de nuevas tendencias. Sesión matutina al aire libre; consulta acceso.', cat: 'deporte', loc: 'Parque Extremo Xamundí Jamundí', status: 'Acceso por confirmar', paid: 'Público; verificar' },
  river: { name: 'Río Pance · pasadía', desc: 'Descanso, sendero, charcos si las condiciones son seguras y almuerzo. No ingresar al agua ante lluvia, creciente o cierre.', cat: 'naturaleza', loc: 'Ecoparque Río Pance Cali', paid: 'Acceso público / consumos' },
  festival: { name: 'Festival de Orquestas', desc: 'Conciertos y baile en Calle 25. La hora exacta sigue pendiente; vuelve con margen desde Pance.', cat: 'feria', loc: 'Calle 25 Cali', status: 'Fecha oficial · hora pendiente', paid: 'Gratis' },
  christ: { name: 'Cristo Rey', desc: 'Panorámica y recorrido por ecoparque (Tramo 5, monumento). Ingreso público habitual desde las 8:00; acceso gratuito. Verifica medidas de diciembre.', cat: 'naturaleza', loc: 'Monumento a Cristo Rey Cali', status: 'Horario habitual · confirmar', paid: 'Gratis' },
  tertulia: { name: 'Museo La Tertulia', desc: 'Arte moderno y contemporáneo, exposiciones y jardines. Entrada nacional general publicada $20.000 con servicio; miércoles abre habitualmente a las 10:00.', cat: 'cultura', loc: 'Museo La Tertulia Avenida Colombia 5-105 Oeste Cali', status: 'Horario habitual · confirmar', paid: 'Paga' },
  linterna: { name: 'La Linterna · taller tipográfico', desc: 'Imprenta artesanal en San Antonio. Descubre carteles, grabado en linóleo, tipos móviles y prensas históricas de 1870, 1890 y 1934. Puedes comprar un afiche; talleres y demostraciones sujetos a disponibilidad.', cat: 'cultura', loc: 'La Linterna Carrera 5 #2-70 San Antonio Cali', status: 'Recomendada · confirmar horario', paid: 'Compras y talleres opcionales' },
  san: { name: 'San Antonio', desc: 'Callejear entre casas tradicionales, mirador, cafés y espacios artísticos.', cat: 'cultura', loc: 'Barrio San Antonio Cali', paid: 'Gratis / consumos' },
  melo: { name: 'Melómanos y Coleccionistas', desc: 'Audiciones de vinilos, salsa y cultura musical en la Unidad Deportiva Jaime Aparicio. Fecha confirmada; hora pendiente.', cat: 'feria', loc: 'Unidad Deportiva Jaime Aparicio Cali', status: 'Fecha oficial · hora pendiente', paid: 'Gratis' },
  close: { name: 'Cierre del Festival de Orquestas', desc: 'Última jornada de música en vivo y celebración de la Feria en Calle 25.', cat: 'feria', loc: 'Calle 25 Cali', status: 'Fecha oficial · hora pendiente', paid: 'Gratis' },
  alameda: { name: 'Galería Alameda', desc: 'Mercado y gastronomía del Pacífico; prueba frutas, champús, lulada y desayunos tradicionales. Confirma horario del 31.', cat: 'gastronomia', loc: 'Galería Alameda Cali', status: 'Por confirmar' },
  muro: { name: 'Muro Parkour Cali (opcional)', desc: 'Entrenamiento libre y comunidad local. Si no hay acceso o estás fatigado, cambia por Gato del Río y San Antonio.', cat: 'deporte', loc: 'Muro Parkour Cali', status: 'Por confirmar' },
  bulevar: { name: 'Bulevar del Río y La Ermita', desc: 'Paseo por el centro junto al río y sus edificios históricos.', cat: 'cultura', loc: 'Bulevar del Río Cali' },
  rest: { name: 'Descanso y tiempo libre', desc: 'Reserva energía, hidratación y espacio para improvisar.', cat: 'descanso' },
  newyear: { name: 'Celebración de Año Nuevo', desc: 'Cena y encuentro para recibir 2027. Reserva con antelación; no se da por confirmado ningún evento específico.', cat: 'gastronomia', status: 'Por reservar' },
  departure: { name: 'Desayuno tranquilo y regreso', desc: 'Check-out y traslado según tu hora de salida. El 1 de enero es festivo; confirma transporte con antelación.', cat: 'descanso' }
};

const ds = [
  ['Sáb', '26', 'dic', 'Sábado, 26 de diciembre'],
  ['Dom', '27', 'dic', 'Domingo, 27 de diciembre'],
  ['Lun', '28', 'dic', 'Lunes, 28 de diciembre'],
  ['Mar', '29', 'dic', 'Martes, 29 de diciembre'],
  ['Mié', '30', 'dic', 'Miércoles, 30 de diciembre'],
  ['Jue', '31', 'dic', 'Jueves, 31 de diciembre'],
  ['Vie', '1', 'ene', 'Viernes, 1 de enero']
];

const plans = [
  {
    id: 'fun', icon: '✦', title: 'Diversión y aventura', short: 'Divertida',
    desc: 'Adrenalina, río, conciertos de gran formato y fiesta sin prisas de museo.',
    pros: 'Maximiza la energía para los conciertos, la aventura en Jamundí y Río Pance, y el descanso antes de las noches largas.',
    scores: [10, 9, 5, 7],
    days: [
      [['Noche', 'arrive'], ['Según llegada', 'salsa']],
      [['09:30–11:30', 'alameda'], ['12:00–14:30', 'lunch'], ['16:00 · puertas', 'super']],
      [['10:30–12:30', 'wild'], ['Tarde · por confirmar', 'carnival'], ['Después · por confirmar', 'aguelulo']],
      [['08:30–11:00', 'jam'], ['12:00–15:30', 'river'], ['Noche · por confirmar', 'flow']],
      [['08:30–10:30', 'christ'], ['12:00–14:00', 'lunch'], ['Desde 15:30 · por confirmar', 'melo'], ['Noche · por confirmar', 'close']],
      [['10:00–12:30', 'bulevar'], ['13:30–17:30', 'rest'], ['Noche', 'newyear']],
      [['Mañana / según salida', 'departure']]
    ]
  },
  {
    id: 'street', icon: '↗', title: 'Callejera y alternativa', short: 'Callejera',
    desc: 'Traceurs locales, gráfica en San Antonio, vinilos, barrio y salsa de raíz.',
    pros: 'Mi recomendación: combina tu afición por el parkour y el arte urbano con espacios independientes (Wild House, Sifakas, Muro, La Linterna y Barrio Obrero) sin apuros.',
    scores: [9, 10, 10, 8],
    days: [
      [['Noche', 'arrive'], ['Según llegada', 'barrio']],
      [['09:30–11:30', 'alameda'], ['11:45–12:45', 'lunch'], ['13:15–14:30 · opcional', 'community'], ['16:00 · puertas', 'super']],
      [['10:30–12:30', 'wild'], ['13:30–14:30 · opcional', 'salsaMuseum'], ['Tarde · por confirmar', 'carnival'], ['Después · por confirmar', 'aguelulo']],
      [['08:30–11:00', 'jam'], ['12:30–14:00', 'lunch'], ['16:00–18:30 · por confirmar', 'melo'], ['Noche · por confirmar', 'festival']],
      [['10:00–12:00', 'tertulia'], ['12:30–13:45', 'lunch'], ['14:00–15:30', 'linterna'], ['15:30–17:30', 'san'], ['Noche · por confirmar', 'close']],
      [['09:30–11:30', 'muro'], ['12:00–14:00', 'gato'], ['14:30–17:30', 'rest'], ['Noche', 'newyear']],
      [['Mañana / según salida', 'departure']]
    ]
  },
  {
    id: 'classic', icon: '☀', title: 'Típica y tradicional', short: 'Típica',
    desc: 'Postales icónicas, naturaleza, patrimonio caleño y un ritmo pausado.',
    pros: 'Recorrido clásico y sin sobrecarga: dedica un día entero al Río Pance, agrupa el circuito de montaña y arte con margen y prioriza la gastronomía tradicional.',
    scores: [8, 6, 9, 10],
    days: [
      [['Noche', 'arrive'], ['Según llegada', 'dinner']],
      [['09:00–11:30', 'garden'], ['12:00–14:30', 'gato'], ['16:00 · puertas', 'super']],
      [['10:00–12:00', 'wild'], ['12:30–14:30', 'lunch'], ['Tarde · por confirmar', 'carnival']],
      [['08:00–10:00', 'christ'], ['11:00–12:30', 'tertulia'], ['12:45–14:15', 'lunch'], ['14:30–16:30', 'san'], ['Tarde/noche · por confirmar', 'melo']],
      [['09:30–15:00', 'river'], ['15:30–18:00', 'rest'], ['Noche · por confirmar', 'close']],
      [['09:00–11:00', 'alameda'], ['11:30–14:30', 'bulevar'], ['15:00–18:00', 'rest'], ['Noche', 'newyear']],
      [['Mañana / según salida', 'departure']]
    ]
  }
];

const notes = [
  'La llegada es nocturna: no compres entradas para el 26 sin conocer tu hora de aterrizaje o llegada. El Salsódromo del 25 queda fuera del viaje.',
  'Domingo de Súper Concierto: llega cerca del estadio antes de las 16:00. La ruta divertida y callejera reservan piernas por la mañana; la tradicional aprovecha el horario dominical del Jardín Botánico (9–15 h).',
  'Lunes de entreno obligatorio en Wild House a media mañana para recuperarse del concierto. Por la tarde, prioridad al Carnaval de Cali Viejo y, si queda energía en las rutas divertida y callejera, Aguelulo en el Barrio Obrero.',
  'Martes según tu mood: aventura sur completa (Jamundí + Pance + Flow) en la divertida; Jamundí + vinilos en Melómanos + Orquestas en la callejera; y circuito oeste con 1 h de bajada entre Cristo Rey y La Tertulia en la tradicional.',
  'Miércoles de contraste: Cristo Rey y cierre de Feria en la divertida; día entero de arte y gráfica en el Oeste (La Tertulia + La Linterna + San Antonio) en la callejera; y pasadía tranquila en el Río Pance sin madrugón en la tradicional.',
  'El 31 no forma parte de la Feria. Mañana ligera según cada estilo (Bulevar, Muro Parkour o Galería Alameda), descanso por la tarde y reserva previa para Año Nuevo.',
  'Festivo de Año Nuevo: deja la mañana abierta hasta confirmar tu vuelo o transporte de regreso.'
];

const criteria = ['Diversión', 'Parkour y deporte', 'Arte y cultura', 'Tradición caleña'];
const colors = ['#d85b37', '#795c9f', '#366f80', '#267b62'];
const DEFAULT_WEIGHTS = [3, 5, 4, 3];

const eventList = [
  ['26 dic. · Noche opcional', 'Cali se viste de Salsa', 'Salsa con artistas invitados en el Diamante de Béisbol. Si llegas tarde, déjalo pasar.', 'Paga', 'Diamante de Béisbol Cali'],
  ['27 dic. · 17:00', 'Súper Concierto', 'Puertas 16:00. Grandes artistas en el estadio Pascual Guerrero.', 'Paga', 'Estadio Pascual Guerrero Cali'],
  ['28 dic. · hora pendiente', 'Carnaval de Cali Viejo', 'Comparsas, teatro, vestuario y danza en la Calle 25.', 'Gratis', 'Calle 25 Carrera 10 Cali'],
  ['26–28 dic. · hora pendiente', 'Aguelulo', 'Salsa y fiesta popular en el Barrio Obrero.', 'Gratis', 'Barrio Obrero Cali'],
  ['29–30 dic. · hora pendiente', 'Festival de Orquestas', 'Música en vivo y cierre de la Feria sobre la Calle 25.', 'Gratis', 'Calle 25 Cali'],
  ['26–30 dic. · hora pendiente', 'Melómanos y Coleccionistas', 'Música en vinilo, memoria salsera y baile. Unidad Deportiva Jaime Aparicio.', 'Gratis', 'Unidad Deportiva Jaime Aparicio Cali'],
  ['25–30 dic. · sedes y horas variables', 'Feria Rural y Comunera', 'Conciertos y encuentro cultural en barrios y corregimientos.', 'Gratis', 'Cali Colombia'],
  ['28–30 dic. · según evento', 'Eventos aliados', 'Living Vallenato (28), Cali Vive el Flow (29), Living Cantina (30), entre otros.', 'Paga', 'Cali Colombia'],
  ['31 dic. · por reservar', 'Año Nuevo', 'Cena y fiesta a elección. Es posterior a la Feria, no se incluye en su agenda oficial.', 'Variable', 'San Fernando Cali']
];

const places = [
  ['01', 'Cristo Rey', 'naturaleza', 'Tramo 5 · monumento', 'Entrada gratuita. Público 8–19 h de lunes a jueves; fines de semana/festivos 8–20 h según boletín 2026. Verifica restricciones de diciembre.', 'Monumento a Cristo Rey Cali', 'https://www.cali.gov.co/boletines/publicaciones/193827/anuncian-apertura-de-cristo-rey-tras-las-inspecciones-realizadas-luego-del-sismo/', 'Alcaldía'],
  ['02', 'Museo La Tertulia', 'cultura', 'Avenida Colombia #5-105 Oeste', '$20.000 general nacional publicado, servicio incluido. Martes 10–18 h; miércoles 10–19 h. Estudiantes $14.000 con carnet vigente.', 'Museo La Tertulia Avenida Colombia 5-105 Oeste Cali', 'https://www.tuboleta.com/es/eventos/museo-la-tertulia', 'Entradas'],
  ['03', 'Jardín Botánico', 'naturaleza', 'Carrera 2 Oeste #21-121', '$23.000 adulto nacional / $44.000 extranjero. Jueves a domingo 9–15 h. Minciencias describe 14 ha, 100 especies de mariposas y 120 tipos de aves.', 'Jardín Botánico de Cali', 'https://www.jardinbotanicodecali.com.co/visita', 'Sitio oficial'],
  ['04', 'Wild House', 'deporte', 'Diagonal 23 #17 A–34 · comuna 10', 'Visita obligatoria. Horario habitual lun–sáb 8–21 h, dom 9–15 h según ficha comercial. Pregunta por clase suelta / open gym, tarifa, sede y horario festivo.', 'Wild House Centro Deportivo Especializado Dg 23 17 A 34 Cali', 'https://wa.me/573215789108', 'WhatsApp'],
  ['05', 'Parkour Jamundí', 'deporte', 'Parque Extremo Xamundí · cerca del SENA', 'Inaugurado oficialmente en agosto de 2025. La Alcaldía proyectó 2.590 m² de zona deportiva en la fase 1 (incluye varias disciplinas, no solo parkour). Horarios no verificados.', 'Parque Extremo Xamundí Jamundí', 'https://jamundi.gov.co/NuestraAlcaldia/SaladePrensa/Paginas/Jamund%C3%AD-le-apuesta-al-deporte-urbano-con-la-apertura-del-Parque-Extremo-Xamund%C3%AD.aspx', 'Alcaldía'],
  ['06', 'Río Pance', 'naturaleza', 'Sur de Cali · ecoparque', 'Paseo junto al río, senderos y baño solo si está permitido y es seguro. Lleva muda, hidratación y consulta condiciones de lluvia y acceso.', 'Ecoparque Río Pance Cali', null, null],
  ['07', 'La Linterna', 'cultura', 'Carrera 5 #2-70 · San Antonio', 'Taller de carteles artesanales con grabado en linóleo y tipos móviles. Prensas de 1870, 1890 y 1934. Horario habitual lun–sáb 10–18 h; confirmar horario de Feria, demostraciones, talleres y precios.', 'La Linterna Carrera 5 #2-70 San Antonio Cali', 'https://lalinternacali.com/', 'Sitio oficial']
];

const budgetDefs = [
  ['travellers', 'Viajeros', 2, 1, 12, 1],
  ['hotel', 'Alojamiento / noche (grupo)', 150000, 0, 5000000, 1000],
  ['food', 'Alimentación / día / persona', 60000, 0, 500000, 1000],
  ['transport', 'Movilidad local (grupo)', 300000, 0, 5000000, 1000],
  ['concert', 'Concierto / persona', 150000, 0, 3000000, 1000],
  ['culture', 'Museo + jardín / persona', 70000, 0, 1000000, 1000],
  ['sport', 'Entrenamientos / persona', 60000, 0, 1000000, 1000],
  ['river', 'Paseo al río / persona', 40000, 0, 1000000, 1000],
  ['nye', 'Año Nuevo / persona', 100000, 0, 2000000, 1000],
  ['reserve', 'Contingencia (%)', 10, 0, 100, 1]
];
const budgetColors = ['#f7bb4e', '#e9794d', '#7fc6a3', '#b2a0db', '#80c6d6', '#c5d28e', '#d5aa82', '#ef93af', '#dce5d9'];

const checks = [
  'Confirmar y reservar Wild House (visita obligatoria): sede, clase suelta, tarifa y horario del lunes 28.',
  'Comprar boletas del Súper Concierto y verificar disponibilidad.',
  'Si eliges Jamundí, confirmar acceso al Parque Extremo Xamundí y prever transporte sur.',
  'Si subes a Cristo Rey, verificar horario especial y posibles reservas.',
  'Si vas al Jardín Botánico el domingo 27, confirmar apertura.',
  'Si visitas La Tertulia, consultar horarios de temporada y entradas.',
  'Si vas al río Pance, comprobar clima y estado del caudal antes de salir.',
  'Reservar alojamiento y Año Nuevo; definir viaje de regreso.',
  'Si incluyes La Linterna, confirmar horario de Feria y si hay demostración en vivo; reservar taller si interesa.'
];

/* Personal planner catalog and planning rules */
const CP_DATES = ['2026-12-26', '2026-12-27', '2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31', '2027-01-01'];
const CP_LABELS = { feria: 'Feria', deporte: 'Deporte', naturaleza: 'Naturaleza', cultura: 'Arte y cultura', gastronomia: 'Gastronomía', descanso: 'Descanso' };
const CP_REQUIRED = { wild: 'Wild House' };
const CP_ADDITIONS = {
  rural: { name: 'Feria Rural y Comunera', desc: 'Música, gastronomía y cultura en barrios y corregimientos. Escoge la sede según el día y confirma la hora.', cat: 'feria', loc: 'Cali Colombia', status: 'Fecha oficial · hora y sede pendientes', paid: 'Gratis' },
  vallenato: { name: 'Living Vallenato', desc: 'Concierto de vallenato en el Diamante de Béisbol el 28 de diciembre.', cat: 'feria', loc: 'Diamante de Béisbol Cali', status: 'Fecha oficial · hora pendiente', paid: 'Paga' },
  flow: { name: 'Cali Vive el Flow', desc: 'Evento aliado de música urbana el 29 de diciembre en el estadio Pascual Guerrero.', cat: 'feria', loc: 'Estadio Pascual Guerrero Cali', status: 'Fecha oficial · hora pendiente', paid: 'Paga' },
  cantina: { name: 'Living Cantina', desc: 'Evento de música popular del 30 de diciembre en el Diamante de Béisbol.', cat: 'feria', loc: 'Diamante de Béisbol Cali', status: 'Fecha oficial · hora pendiente', paid: 'Paga' }
};
const CP_CATALOG = { ...activities, ...CP_ADDITIONS, salsa: { ...activities.salsa, name: 'Cali se viste de Salsa' } };
const CP_OFFICIAL = { arrive: [0], departure: [6], salsa: [0], barrio: [0, 1, 2], super: [1], carnival: [2], aguelulo: [0, 1, 2], festival: [3, 4], melo: [0, 1, 2, 3, 4], close: [4], rural: [0, 1, 2, 3, 4], vallenato: [2], flow: [3], cantina: [4], newyear: [5] };
const CP_ZONES = {
  christ: 'oeste', tertulia: 'oeste', garden: 'oeste', linterna: 'oeste', san: 'oeste', gato: 'oeste',
  jam: 'sur', river: 'sur',
  super: 'estadio', flow: 'estadio', melo: 'estadio', salsa: 'estadio', vallenato: 'estadio', cantina: 'estadio',
  carnival: 'centro', aguelulo: 'centro', barrio: 'centro', salsaMuseum: 'centro', festival: 'centro', close: 'centro', bulevar: 'centro', wild: 'centro', alameda: 'centro',
  dinner: 'estadio'
};
const CP_DEFAULT_DURATIONS = { super: 240, festival: 240, close: 240, carnival: 180, river: 180, newyear: 180, melo: 180, flow: 240, vallenato: 240, cantina: 240 };

let selected = 1;
let day = 1;
let weights = [...DEFAULT_WEIGHTS];
let checked = [];
let cpRows = [];
let cpCustom = {};
let cpSelected = null;
let cpEdit = null;
let cpCounter = 0;
let cpSaved = true;
let cpPendingShare = null;

function safeStorageGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function safeStorageSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    return false;
  }
}

function cpTodayIndex() {
  try {
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    const idx = CP_DATES.indexOf(today);
    return idx >= 0 ? idx : null;
  } catch (e) {
    return null;
  }
}

const cpEscape = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cpAllCatalog = () => ({ ...CP_CATALOG, ...cpCustom });
const cpGetActivity = (k, customMap = cpCustom) => (Object.prototype.hasOwnProperty.call(CP_CATALOG, k) ? CP_CATALOG[k] : Object.prototype.hasOwnProperty.call(customMap, k) ? customMap[k] : null);
const cpKnown = (k, customMap = cpCustom) => typeof k === 'string' && cpGetActivity(k, customMap) !== null;
const cpIsCustom = (k) => typeof k === 'string' && k.startsWith('custom-') && Object.prototype.hasOwnProperty.call(cpCustom, k);
const cpMandatory = (k) => Object.prototype.hasOwnProperty.call(CP_REQUIRED, k);
const cpTime = (t) => typeof t === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(t);
const cpMinutes = (t) => (cpTime(t) ? Number(t.slice(0, 2)) * 60 + Number(t.slice(3)) : null);
const cpAllowed = (k, d) => Number.isInteger(d) && d >= 0 && d < 7 && (!Object.prototype.hasOwnProperty.call(CP_OFFICIAL, k) || CP_OFFICIAL[k].includes(d));
const cpNewId = () => 'cp-' + Date.now().toString(36) + '-' + (++cpCounter).toString(36);
const cpNewCustomKey = () => 'custom-' + Date.now().toString(36) + '-' + (++cpCounter).toString(36);
const cpSorted = (arr) => [...arr].sort((a, b) => a.day - b.day || (cpMinutes(a.start) ?? 1441) - (cpMinutes(b.start) ?? 1441) || a.id.localeCompare(b.id));
const cpNormalize = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

function cpValidCustomEntry(key, raw) {
  if (typeof key !== 'string' || !/^custom-[a-z0-9-]+$/.test(key) || !raw || typeof raw !== 'object') return null;
  const name = typeof raw.name === 'string' ? raw.name.trim().slice(0, 80) : '';
  if (!name) return null;
  const cat = Object.prototype.hasOwnProperty.call(CP_LABELS, raw.cat) ? raw.cat : 'descanso';
  const desc = typeof raw.desc === 'string' ? raw.desc.trim().slice(0, 240) : '';
  const loc = typeof raw.loc === 'string' ? raw.loc.trim().slice(0, 140) : '';
  return { name, desc: desc || 'Actividad personalizada añadida por el viajero.', cat, loc, status: 'Actividad propia', paid: '' };
}

function cpValidRow(raw, customMap = cpCustom) {
  if (!raw || typeof raw !== 'object' || !cpKnown(raw.key, customMap) || !cpAllowed(raw.key, raw.day)) return null;
  const start = cpTime(raw.start) ? raw.start : '';
  const end = cpTime(raw.end) ? raw.end : '';
  if (end && (!start || cpMinutes(end) <= cpMinutes(start))) return null;
  return {
    id: typeof raw.id === 'string' && /^cp-[a-z0-9]+-[a-z0-9]+$/.test(raw.id) ? raw.id : cpNewId(),
    key: raw.key,
    day: raw.day,
    start,
    end,
    note: typeof raw.note === 'string' ? raw.note.slice(0, 240) : '',
    hint: typeof raw.hint === 'string' ? raw.hint.slice(0, 95) : ''
  };
}

function cpPersist() {
  cpSaved = safeStorageSet(STORAGE_KEYS.plan, cpRows) && safeStorageSet(STORAGE_KEYS.custom, cpCustom);
}

function cpLoadStored() {
  const rawCustom = safeStorageGet(STORAGE_KEYS.custom, {});
  const validCustom = {};
  if (rawCustom && typeof rawCustom === 'object' && !Array.isArray(rawCustom)) {
    for (const [k, v] of Object.entries(rawCustom).slice(0, 100)) {
      const entry = cpValidCustomEntry(k, v);
      if (entry) validCustom[k] = entry;
    }
  }
  cpCustom = validCustom;

  const data = safeStorageGet(STORAGE_KEYS.plan, []);
  if (Array.isArray(data)) {
    const used = new Set();
    cpRows = data.slice(0, 500).map((r) => cpValidRow(r, cpCustom)).filter((r) => r && !used.has(r.id) && used.add(r.id));
  } else {
    cpRows = [];
  }
}

function cpParseSlot(text) {
  const range = text.match(/(\d{2}:\d{2})[–-](\d{2}:\d{2})/);
  if (range && cpTime(range[1]) && cpTime(range[2]) && cpMinutes(range[2]) > cpMinutes(range[1])) return { start: range[1], end: range[2], hint: '' };
  const point = text.match(/(\d{2}:\d{2})/);
  return { start: point && cpTime(point[1]) ? point[1] : '', end: '', hint: text };
}

function cpTemplateRows(id) {
  const p = plans.find((x) => x.id === id);
  if (!p) return [];
  return p.days.flatMap((pairs, d) => pairs.map(([slot, key]) => ({ id: cpNewId(), key, day: d, ...cpParseSlot(slot), note: '' }))).filter((r) => cpAllowed(r.key, r.day));
}

function cpChooseDefault(key) {
  const itinerary = plans[selected] || plans[1];
  for (let d = 0; d < 7; d++) {
    const pair = itinerary.days[d].find((x) => x[1] === key);
    if (pair && cpAllowed(key, d)) return { day: d, ...cpParseSlot(pair[0]) };
  }
  const d = CP_OFFICIAL[key]?.[0] ?? 1;
  return { day: d, start: '', end: '', hint: '' };
}

function cpWarnings(row) {
  const warnings = [];
  const s = cpMinutes(row.start);
  const e = cpMinutes(row.end);
  const d = row.day;
  const k = row.key;
  const outside = (open, close) => s !== null && (s < open || s >= close || (e !== null && e > close));

  if (d === 0 && k !== 'arrive' && s !== null && s < 18 * 60) warnings.push('Llegas la noche del 26; verifica que alcances esta actividad.');
  if (d === 6 && k !== 'departure') warnings.push('El 1 de enero regresas y es festivo. Confirma salida y apertura.');
  if (!cpAllowed(k, d)) warnings.push('La fecha no coincide con las fechas publicadas de esta actividad.');
  if (k === 'super') {
    if (s !== null && s > 17 * 60) warnings.push('El concierto inicia oficialmente a las 17:00; puertas a las 16:00.');
    if (e !== null && e <= 17 * 60) warnings.push('El bloque termina antes o al inicio oficial del concierto (17:00); revisa la franja.');
    if (e !== null) warnings.push('La hora de cierre del concierto no está publicada; tu fin es provisional.');
  }
  if (k === 'garden') {
    if (![0, 1, 5].includes(d)) warnings.push(d === 6 ? 'El 1 de enero es viernes festivo y no coincide con el horario habitual (jue–dom); confirma apertura.' : 'El horario habitual del Jardín es jueves a domingo; confirma excepciones.');
    if (outside(9 * 60, 15 * 60)) warnings.push('El horario habitual del Jardín es de 9:00 a 15:00.');
  }
  if (k === 'linterna') {
    if (d === 1) warnings.push('La Linterna no figura con apertura dominical habitual; consulta antes.');
    if (outside(10 * 60, 18 * 60)) warnings.push('La Linterna publica horario habitual de 10:00 a 18:00.');
  }
  if (k === 'tertulia') {
    if (d === 2) warnings.push('La Tertulia abre habitualmente de martes a domingo; confirma excepciones del lunes.');
    const hours = { 0: [600, 1260], 1: [840, 1260], 3: [600, 1080], 4: [600, 1140], 5: [600, 1260], 6: [600, 1260] }[d];
    if (hours && outside(...hours)) warnings.push('La franja no coincide con el horario habitual de La Tertulia ese día.');
  }
  if (k === 'christ' && outside(480, [0, 1, 6].includes(d) ? 1200 : 1140)) warnings.push('Revisa el horario habitual de ingreso al monumento Cristo Rey desde las 8:00.');
  if (k === 'wild' && outside(d === 1 ? 540 : 480, d === 1 ? 900 : 1260)) warnings.push('Revisa la franja habitual de Wild House: lunes a sábado 8–21 h; domingo 9–15 h.');
  return warnings;
}

function cpRequiredGap(a, b) {
  if ((a.key === 'jam' && b.key === 'river') || (a.key === 'river' && b.key === 'jam')) return 45;
  if (a.key === 'christ' && ['tertulia', 'linterna', 'san', 'garden'].includes(b.key)) return 45;
  const za = CP_ZONES[a.key];
  const zb = CP_ZONES[b.key];
  if (za && zb && za !== zb) return 30;
  return 0;
}

function cpAnalyze(rows, customMap = cpCustom) {
  const marked = new Set();
  const tightIds = new Set();
  const pairs = [];
  const transferWarnings = [];

  for (let i = 0; i < rows.length; i++) {
    for (let j = i + 1; j < rows.length; j++) {
      const a = rows[i];
      const b = rows[j];
      if (a.day !== b.day || !a.start || !b.start) continue;
      const as = cpMinutes(a.start);
      const bs = cpMinutes(b.start);
      const ae = cpMinutes(a.end);
      const be = cpMinutes(b.end);
      const collision = ae !== null && be !== null ? as < be && bs < ae : ae === null && be === null ? as === bs : ae === null ? as >= bs && as < be : bs >= as && bs < ae;
      if (collision) {
        marked.add(a.id);
        marked.add(b.id);
        pairs.push([a, b]);
      }
    }
  }

  let minutes = 0;
  for (let d = 0; d < 7; d++) {
    const timed = cpSorted(rows.filter((r) => r.day === d && r.start));
    for (let i = 0; i < timed.length - 1; i++) {
      const prev = timed[i];
      const curr = timed[i + 1];
      if (!prev.end) continue;
      const gap = cpMinutes(curr.start) - cpMinutes(prev.end);
      const need = cpRequiredGap(prev, curr);
      if (gap >= 0 && need > 0 && gap < need && !marked.has(prev.id) && !marked.has(curr.id)) {
        tightIds.add(curr.id);
        const prevAct = cpGetActivity(prev.key, customMap);
        const currAct = cpGetActivity(curr.key, customMap);
        if (prevAct && currAct) {
          transferWarnings.push(ds[d][0] + ' ' + ds[d][1] + ' ' + ds[d][2] + ': solo ' + gap + ' min de traslado entre ' + prevAct.name + ' y ' + currAct.name + ' (reserva al menos ' + need + ' min).');
        }
      }
    }

    const ranges = rows.filter((r) => r.day === d && r.start && r.end).map((r) => [cpMinutes(r.start), cpMinutes(r.end)]).sort((a, b) => a[0] - b[0]);
    let from = null;
    let to = null;
    for (const [a, b] of ranges) {
      if (from === null) {
        from = a;
        to = b;
      } else if (a <= to) {
        to = Math.max(to, b);
      } else {
        minutes += to - from;
        from = a;
        to = b;
      }
    }
    if (from !== null) minutes += to - from;
  }

  const ruleWarnings = rows.flatMap((r) => {
    const act = cpGetActivity(r.key, customMap);
    return cpWarnings(r).map((w) => (act ? act.name : r.key) + ': ' + w);
  });

  return {
    marked,
    tightIds,
    pairs,
    minutes,
    partial: rows.filter((r) => !r.start || !r.end).length,
    covered: new Set(rows.map((r) => r.key)),
    warnings: [...transferWarnings, ...ruleWarnings],
    transferWarnings
  };
}

function cpEncodeShare(rows = cpRows, customMap = cpCustom) {
  const usedCustom = {};
  for (const r of rows) {
    if (Object.prototype.hasOwnProperty.call(customMap, r.key)) {
      usedCustom[r.key] = customMap[r.key];
    }
  }
  const payload = {
    v: 1,
    rows: rows.map((r) => ({ k: r.key, d: r.day, s: r.start || '', e: r.end || '', n: r.note || '', h: r.hint || '' })),
    custom: usedCustom
  };
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function cpDecodeShare(token) {
  if (typeof token !== 'string' || !token || token.length > 48000) return null;
  try {
    let b64 = token.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const parsed = JSON.parse(new TextDecoder().decode(bytes));
    return cpParsePayload(parsed);
  } catch (e) {
    return null;
  }
}

function cpParsePayload(parsed) {
  if (!parsed || typeof parsed !== 'object') return null;
  const rawRows = Array.isArray(parsed) ? parsed : Array.isArray(parsed.rows) ? parsed.rows : null;
  if (!rawRows) return null;

  const customMap = {};
  if (parsed.custom && typeof parsed.custom === 'object' && !Array.isArray(parsed.custom)) {
    for (const [k, v] of Object.entries(parsed.custom).slice(0, 100)) {
      const entry = cpValidCustomEntry(k, v);
      if (entry) customMap[k] = entry;
    }
  }

  const rows = [];
  const used = new Set();
  for (const item of rawRows.slice(0, 500)) {
    if (!item || typeof item !== 'object') continue;
    const normalized = 'key' in item ? item : { key: item.k, day: item.d, start: item.s, end: item.e, note: item.n, hint: item.h };
    const valid = cpValidRow(normalized, customMap);
    if (valid && !used.has(valid.id)) {
      used.add(valid.id);
      rows.push(valid);
    }
  }
  return { rows, custom: customMap };
}

function cpICSescape(s) {
  return String(s ?? '').replace(/\\/g, '\\\\').replace(/\r\n|\r|\n/g, '\\n').replace(/;/g, '\\;').replace(/,/g, '\\,');
}
function cpICSdate(d) { return d.replace(/-/g, ''); }
function cpNextDate(d) {
  const date = new Date(d + 'T00:00:00Z');
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
}
function cpUTC(d, t) {
  return new Date(d + 'T' + t + ':00-05:00').toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}
function cpMinutesToTime(min) {
  const clamped = Math.min(23 * 60 + 59, Math.max(0, min));
  const h = String(Math.floor(clamped / 60)).padStart(2, '0');
  const m = String(clamped % 60).padStart(2, '0');
  return h + ':' + m;
}
function cpFold(line) {
  let result = '';
  let chunk = '';
  let bytes = 0;
  const enc = new TextEncoder();
  for (const c of line) {
    const n = enc.encode(c).length;
    if (bytes + n > 75) {
      result += chunk + '\r\n';
      chunk = ' ';
      bytes = 1;
    }
    chunk += c;
    bytes += n;
  }
  return result + chunk;
}

function cpICS(rows = cpRows, customMap = cpCustom) {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Cali en Movimiento//Plan personal//ES',
    'CALSCALE:GREGORIAN',
    'X-WR-CALNAME:Mi viaje a Cali',
    'X-WR-TIMEZONE:America/Bogota'
  ];
  for (const r of cpSorted(rows)) {
    const a = cpGetActivity(r.key, customMap);
    if (!a) continue;
    const date = CP_DATES[r.day];
    lines.push('BEGIN:VEVENT', 'UID:' + r.id + '@cali-en-movimiento.local', 'DTSTAMP:' + stamp, 'SUMMARY:' + cpICSescape(a.name), 'STATUS:TENTATIVE');
    let timeStatus = 'Franja de planificación provisional.';
    if (r.start) {
      lines.push('DTSTART:' + cpUTC(date, r.start));
      if (r.end) {
        lines.push('DTEND:' + cpUTC(date, r.end));
      } else {
        const dur = CP_DEFAULT_DURATIONS[r.key] ?? 120;
        const fallbackEnd = cpMinutesToTime(cpMinutes(r.start) + dur);
        lines.push('DTEND:' + cpUTC(date, fallbackEnd));
        timeStatus = 'Fin por confirmar (duración estimada por defecto hasta las ' + fallbackEnd + ').';
      }
    } else {
      lines.push('DTSTART;VALUE=DATE:' + cpICSdate(date), 'DTEND;VALUE=DATE:' + cpICSdate(cpNextDate(date)), 'TRANSP:TRANSPARENT');
      timeStatus = 'Hora pendiente de asignar.';
    }
    if (a.loc) lines.push('LOCATION:' + cpICSescape(a.loc));
    lines.push('DESCRIPTION:' + cpICSescape([a.desc, r.hint || '', r.note || '', timeStatus].filter(Boolean).join('\n')), 'END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  return lines.map(cpFold).join('\r\n') + '\r\n';
}

/* DOM Rendering & Interactive Logic */
function setPlan(i) {
  selected = i;
  renderPlans();
  renderAgenda();
  renderPrint();
}

function setDay(i) {
  day = i;
  renderDates();
  renderAgenda();
}

function renderPlans() {
  $('plans').innerHTML = plans.map((p, i) => '<button type="button" class="planbtn" data-plan-index="' + i + '" aria-pressed="' + (i === selected) + '"><span class="plan-icon">' + p.icon + '</span><h3>' + p.title + '</h3><p class="sub">' + p.desc + '</p>' + (i === 1 ? '<span class="tag">Recomendación editorial</span>' : '') + '</button>').join('');
}

function renderDates() {
  $('dates').innerHTML = ds.map((d, i) => '<button type="button" class="daybtn" data-day-index="' + i + '" aria-label="' + d[3] + '" aria-pressed="' + (i === day) + '"><span>' + d[0] + '</span><b>' + d[1] + '</b><span>' + d[2] + '</span></button>').join('');
}

function block(pair) {
  const [t, k] = pair;
  const a = activities[k];
  return '<div class="item"><div class="time">' + t + '</div><div class="item-body" style="--c:' + C[a.cat] + '"><strong>' + a.name + '</strong><p>' + a.desc + '</p><div class="tags">' + (a.status ? '<span class="tag ' + (a.status === 'Inicio confirmado' ? '' : 'warn') + '">' + a.status + '</span>' : '') + (a.paid ? '<span class="tag ' + (a.paid === 'Gratis' ? 'free' : 'paid') + '">' + a.paid + '</span>' : '') + (a.loc ? link(maps(a.loc), 'Mapa') : '') + '</div></div></div>';
}

function score(p) {
  const sum = weights.reduce((a, b) => a + b, 0);
  return sum ? weights.reduce((v, w, i) => v + w * p.scores[i], 0) / sum : null;
}

function renderAgenda() {
  const p = plans[selected];
  $('agenda').innerHTML = '<div class="agenda-head"><div><h3>' + ds[day][3] + '</h3><p class="sub">' + p.title + '</p></div><span class="tag">' + (day === 6 ? 'Festivo' : day < 5 ? 'Feria' : 'Año Nuevo') + '</span></div><div class="timeline">' + p.days[day].map(block).join('') + '</div><p class="note">' + notes[day] + '</p>';
  renderProfile();
}

function renderProfile() {
  const p = plans[selected];
  const s = score(p);
  $('profile').innerHTML = '<div class="scorebig">' + (s === null ? '—' : s.toFixed(1).replace('.', ',')) + '<span style="font-size:24px">/10</span></div><p class="small">Afinidad según tus pesos actuales</p><div class="scoregrid">' + criteria.map((c, i) => '<div class="bar-row"><span>' + c + '</span><div class="bar"><div class="fill" style="width:' + p.scores[i] * 10 + '%;background:' + colors[i] + '"></div></div><b>' + p.scores[i] + '</b></div>').join('') + '</div><p class="sub">' + p.pros + '</p><div class="note">Todas las rutas incluyen el entreno obligatorio en Wild House y adaptan el resto de lugares y eventos de Feria al estilo de cada opción. La asistencia real depende de los horarios finales.</div>';
}

function renderPrint() {
  $('printDays').innerHTML = '<h3 style="margin-top:15px">Agenda completa · ' + plans[selected].title + '</h3>' + plans[selected].days.map((d, i) => '<div class="card" style="margin:10px 0"><h3>' + ds[i][3] + '</h3>' + d.map(block).join('') + '<p class="note">' + notes[i] + '</p></div>').join('');
}

function renderMatrix() {
  $('matrix').innerHTML = '<table class="matrix"><thead><tr><th>Fecha</th>' + plans.map((p) => '<th>' + p.title + '</th>').join('') + '</tr></thead><tbody>' + ds.map((d, i) => '<tr><th>' + d[0] + ' ' + d[1] + ' ' + d[2] + '</th>' + plans.map((p) => '<td>' + p.days[i].map(([t, k]) => '<strong>' + activities[k].name + '</strong><small>' + t + '</small>').join('<div style="height:7px"></div>') + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
}

function renderScores() {
  $('scoreTable').innerHTML = '<table class="matrix" style="min-width:490px"><thead><tr><th>Dimensión</th>' + plans.map((p) => '<th>' + p.short + '</th>').join('') + '</tr></thead><tbody>' + criteria.map((c, i) => '<tr><th>' + c + '</th>' + plans.map((p) => '<td><div style="display:flex;align-items:center;gap:8px"><div class="bar" style="flex:1"><div class="fill" style="width:' + p.scores[i] * 10 + '%;background:' + colors[i] + '"></div></div><b>' + p.scores[i] + '</b></div></td>').join('') + '</tr>').join('') + '</tbody></table>';
}

function loadWeights() {
  const saved = safeStorageGet(STORAGE_KEYS.weights, null);
  if (Array.isArray(saved) && saved.length === criteria.length) {
    weights = saved.map((w, i) => {
      const n = Number(w);
      return Number.isInteger(n) && n >= 0 && n <= 10 ? n : DEFAULT_WEIGHTS[i];
    });
  }
}

function renderWeights() {
  $('weights').innerHTML = criteria.map((c, i) => '<div class="range"><label for="weight' + i + '">' + c + '</label><output id="wout' + i + '">' + weights[i] + '/10</output><input type="range" id="weight' + i + '" value="' + weights[i] + '" min="0" max="10" step="1" aria-label="' + c + '"></div>').join('');
  criteria.forEach((_, i) => $('weight' + i).addEventListener('input', (e) => {
    weights[i] = +e.target.value;
    $('wout' + i).textContent = weights[i] + '/10';
    safeStorageSet(STORAGE_KEYS.weights, weights);
    renderRank();
    renderProfile();
  }));
}

function renderRank() {
  const ranked = plans.map((p) => ({ p, s: score(p) })).sort((a, b) => (b.s ?? 0) - (a.s ?? 0));
  if (ranked[0].s === null) {
    $('ranks').innerHTML = '<p class="small">Asigna al menos un peso mayor a cero.</p>';
    $('recommend').textContent = 'Sin pesos no hay una recomendación calculable.';
    return;
  }
  $('ranks').innerHTML = ranked.map(({ p, s }, i) => '<div class="rank-row ' + (i === 0 ? 'top-rank' : '') + '"><span>' + p.short + '</span><div class="bar"><div class="fill" style="width:' + s * 10 + '%;background:' + ['#267b62', '#d85b37', '#795c9f'][i] + '"></div></div><b>' + s.toFixed(2).replace('.', ',') + '</b></div>').join('');
  const tied = ranked.filter((x) => Math.abs(x.s - ranked[0].s) < 1e-9);
  $('recommend').textContent = tied.length > 1 ? 'Empate: ' + tied.map((x) => x.p.title).join(' y ') + '. Decide por logística o disponibilidad.' : 'Con tus prioridades actuales gana ' + ranked[0].p.title + ' con ' + ranked[0].s.toFixed(2).replace('.', ',') + '/10. Ventaja frente a la segunda: ' + (ranked[0].s - ranked[1].s).toFixed(2).replace('.', ',') + ' puntos.';
}

function renderEvents() {
  $('events').innerHTML = eventList.map(([d, n, desc, pr, loc]) => '<article class="card event" style="--c:' + (pr === 'Gratis' ? C.naturaleza : C.feria) + '"><div class="when">' + d + '</div><h3>' + n + '</h3><p>' + desc + '</p><div class="links"><span class="tag ' + (pr === 'Gratis' ? 'free' : pr === 'Paga' ? 'paid' : 'warn') + '">' + pr + '</span>' + link(maps(loc), 'Mapa') + '</div></article>').join('');
}

function renderPlaces() {
  $('places').innerHTML = places.map(([i, n, c, l, d, q, u, b]) => '<article class="card place" style="--c:' + C[c] + '"><span class="tag">' + ({ naturaleza: 'Naturaleza', deporte: 'Entrenamiento', cultura: 'Arte y cultura' })[c] + '</span><h3>' + n + '</h3><b class="small">' + l + '</b><p>' + d + '</p><div class="geo">' + link(maps(q), 'Ubicación') + (u ? link(u, b) : '') + '</div></article>').join('');
}

function renderFields() {
  const saved = safeStorageGet(STORAGE_KEYS.budget, {});
  $('fields').innerHTML = budgetDefs.map(([k, label, defVal, min, max, step]) => {
    const raw = saved && typeof saved === 'object' ? Number(saved[k]) : NaN;
    const value = Number.isFinite(raw) ? Math.min(max, Math.max(min, raw)) : defVal;
    return '<div class="field"><label for="b-' + k + '">' + label + '</label><input id="b-' + k + '" type="number" inputmode="numeric" min="' + min + '" max="' + max + '" step="' + step + '" value="' + value + '"></div>';
  }).join('');
  budgetDefs.forEach(([k]) => $('b-' + k).addEventListener('input', () => {
    saveBudget();
    calculate();
  }));
}

function val(k) {
  const def = budgetDefs.find((x) => x[0] === k);
  const el = $('b-' + k);
  const n = Number(el.value);
  return Math.min(def[4], Math.max(def[3], Number.isFinite(n) ? n : def[2]));
}

function saveBudget() {
  const payload = {};
  for (const [k] of budgetDefs) payload[k] = val(k);
  safeStorageSet(STORAGE_KEYS.budget, payload);
}

function calculate() {
  const n = Math.round(val('travellers'));
  const base = [
    ['Alojamiento (6 noches)', val('hotel') * 6],
    ['Alimentación (6 días)', val('food') * 6 * n],
    ['Movilidad local', val('transport')],
    ['Súper Concierto', val('concert') * n],
    ['Museo y jardín', val('culture') * n],
    ['Entrenamientos', val('sport') * n],
    ['Río', val('river') * n],
    ['Año Nuevo', val('nye') * n]
  ];
  const subtotal = base.reduce((s, x) => s + x[1], 0);
  const cont = val('reserve') / 100;
  const total = subtotal * (1 + cont);
  const rows = [...base, ['Contingencia', subtotal * cont]];
  $('total').textContent = money(total);
  $('perperson').textContent = money(total / n);
  $('stack').innerHTML = rows.map(([k, v], i) => '<div title="' + k + ': ' + money(v) + '" style="width:' + (total ? v / total * 100 : 0) + '%;background:' + budgetColors[i] + '"></div>').join('');
  $('breakdown').innerHTML = rows.map(([k, v], i) => '<div class="budget-line"><span class="dot" style="background:' + budgetColors[i] + '"></span><span>' + k + ' <small style="color:#c6dbce">(' + (total ? v / total * 100 : 0).toFixed(1).replace('.', ',') + '%)</small></span><b>' + money(v) + '</b></div>').join('');
  const fixed = base[4][1] + base[3][1];
  const uncertain = subtotal - fixed;
  const scenarios = [['Bajo', (fixed + uncertain * 0.8) * (1 + cont)], ['Base', total], ['Alto', (fixed + uncertain * 1.2) * (1 + cont)]];
  $('scenarios').innerHTML = scenarios.map(([k, v]) => '<div><span>' + k + '</span><strong>' + money(v) + '</strong></div>').join('');
  $('savings').textContent = 'Rango por escenario, no intervalo de confianza: concierto y entradas culturales se mantienen al valor presupuestado, demás rubros varían ±20%. Si ' + n + ' viajero(s) comparten hotel y movilidad, su costo por persona es ' + money((base[0][1] + base[2][1]) / n) + ' antes de contingencia.';
}

function loadChecks() {
  const saved = safeStorageGet(STORAGE_KEYS.checks, []);
  if (Array.isArray(saved)) checked = saved.filter((i) => Number.isInteger(i) && i >= 0 && i < checks.length);
}

function renderChecks() {
  $('checklist').innerHTML = checks.map((c, i) => '<label class="check-row"><input type="checkbox" data-check="' + i + '" ' + (checked.includes(i) ? 'checked' : '') + '><span>' + c + '</span></label>').join('');
  document.querySelectorAll('[data-check]').forEach((x) => x.addEventListener('change', () => {
    const i = +x.dataset.check;
    checked = x.checked ? [...new Set([...checked, i])] : checked.filter((v) => v !== i);
    persistChecks();
  }));
  persistChecks();
}

function persistChecks() {
  safeStorageSet(STORAGE_KEYS.checks, checked);
  $('progressText').textContent = checked.length + ' de ' + checks.length;
  $('progress').style.width = (checked.length / checks.length * 100) + '%';
}

/* Personal Planner DOM */
function cpCatalogRender() {
  const needle = cpNormalize($('cp-search').value);
  const cat = $('cp-category').value;
  const catalog = cpAllCatalog();
  const hits = Object.entries(catalog)
    .filter(([k, a]) => (!cat || (cat === 'required' ? cpMandatory(k) : cat === 'custom' ? cpIsCustom(k) : a.cat === cat)) && cpNormalize(a.name + ' ' + a.desc + ' ' + (a.loc || '')).includes(needle))
    .sort(([ka, a], [kb, b]) => Number(cpMandatory(kb)) - Number(cpMandatory(ka)) || Number(cpIsCustom(kb)) - Number(cpIsCustom(ka)) || a.name.localeCompare(b.name, 'es'));
  $('cp-catalog-count').textContent = hits.length + ' de ' + Object.keys(catalog).length;
  $('cp-catalog').innerHTML = hits.length ? hits.map(([k, a]) => {
    const count = cpRows.filter((r) => r.key === k).length;
    return '<div class="cp-pick" style="--act:' + C[a.cat] + '" role="button" tabindex="0" data-cp-key="' + k + '" aria-pressed="' + (cpSelected === k) + '"><div><strong>' + cpEscape(a.name) + '</strong>' + (cpMandatory(k) ? '<span class="cp-required">Visita obligatoria</span>' : '') + (cpIsCustom(k) ? '<span class="cp-custom-tag">Propia</span>' : '') + (count ? '<span class="cp-planned">En tu plan: ' + count + '</span>' : '') + '</div><div class="cp-pick-actions">' + (cpIsCustom(k) ? '<button type="button" class="cp-pick-del" data-cp-custom-del="' + k + '" aria-label="Eliminar actividad propia ' + cpEscape(a.name) + '">✕</button>' : '') + '<span class="cp-pick-plus" aria-hidden="true">+</span></div><small>' + CP_LABELS[a.cat] + (CP_OFFICIAL[k] ? ' · ' + CP_OFFICIAL[k].map((d) => ds[d][1] + ' ' + ds[d][2]).join(', ') : '') + (a.paid ? ' · ' + cpEscape(a.paid) : '') + '</small></div>';
  }).join('') : '<p class="small">No hay actividades con ese filtro.</p>';
}

function cpDateOptions(key, d) {
  $('cp-date').innerHTML = ds.map((item, i) => '<option value="' + i + '" ' + (!key || cpAllowed(key, i) ? '' : 'disabled') + (i === d ? ' selected' : '') + '>' + item[3] + (i === 0 ? ' · llegada de noche' : i === 6 ? ' · regreso y festivo' : '') + '</option>').join('');
  $('cp-date').value = String(d);
}

function cpDisplayMessage(text, error = false) {
  $('cp-message').textContent = text;
  $('cp-message').classList.toggle('error', error);
}

function cpResetEditor() {
  cpSelected = null;
  cpEdit = null;
  $('cp-editor-title').textContent = 'Programar actividad';
  $('cp-selected').innerHTML = '<strong>Elige una actividad</strong><p>Selecciona una de la lista para editar la fecha, el horario o una nota.</p>';
  $('cp-selected').style.borderLeftColor = 'var(--green)';
  cpDateOptions(null, 1);
  $('cp-start').value = '';
  $('cp-end').value = '';
  $('cp-note').value = '';
  $('cp-add').textContent = 'Agregar al calendario';
  $('cp-add').disabled = true;
  $('cp-cancel').hidden = true;
  $('cp-editor-warnings').innerHTML = '';
  cpCatalogRender();
}

function cpEditorRow() {
  return { id: cpEdit || '', key: cpSelected, day: Number($('cp-date').value), start: $('cp-start').value, end: $('cp-end').value, note: $('cp-note').value.trim(), hint: '' };
}

function cpEditorWarnings() {
  if (!cpSelected) { $('cp-editor-warnings').innerHTML = ''; return; }
  const r = cpEditorRow();
  const warnings = cpWarnings(r);
  if (r.end && (!r.start || cpMinutes(r.end) <= cpMinutes(r.start))) {
    warnings.unshift('El fin debe ser posterior al inicio del mismo día. Divide en dos bloques si cruza medianoche.');
  }
  const draftState = cpAnalyze([...cpRows.filter((x) => x.id !== cpEdit), { ...r, id: 'draft' }]);
  if (r.start && draftState.marked.has('draft')) {
    warnings.unshift('Esta franja coincide con otra actividad. Puedes ajustarla o guardar de todos modos.');
  } else if (r.start && draftState.tightIds.has('draft')) {
    warnings.unshift('El margen de traslado antes de esta actividad puede ser ajustado según la zona.');
  }
  $('cp-editor-warnings').innerHTML = warnings.length ? '<div class="cp-warning"><ul>' + warnings.map((w) => '<li>' + cpEscape(w) + '</li>').join('') + '</ul></div>' : '';
}

function cpOpenEditor(key, row = null) {
  const a = cpGetActivity(key);
  if (!a) return;
  cpSelected = key;
  cpEdit = row?.id || null;
  const def = row || cpChooseDefault(key);
  $('cp-editor-title').textContent = cpEdit ? 'Editar actividad' : 'Programar actividad';
  $('cp-selected').style.borderLeftColor = C[a.cat];
  $('cp-selected').innerHTML = '<strong>' + cpEscape(a.name) + '</strong><p>' + cpEscape(a.desc) + '</p>' + (a.status ? '<span class="tag warn">' + cpEscape(a.status) + '</span>' : '') + (cpMandatory(key) ? ' <span class="tag free">Obligatoria</span>' : '') + (a.loc && !['Alojamiento', 'Cali Colombia'].includes(a.loc) ? ' <span style="font-size:12px;display:inline-block;margin:8px 0 0">' + link(maps(a.loc), 'Ubicación') + '</span>' : '');
  cpDateOptions(key, def.day);
  $('cp-start').value = def.start;
  $('cp-end').value = def.end;
  $('cp-note').value = row?.note || '';
  $('cp-add').textContent = cpEdit ? 'Guardar cambios' : 'Agregar al calendario';
  $('cp-add').disabled = false;
  $('cp-cancel').hidden = !cpEdit;
  cpDisplayMessage('');
  cpCatalogRender();
  cpEditorWarnings();
  $('cp-form').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function cpEventCard(row, state) {
  const a = cpGetActivity(row.key);
  if (!a) return '';
  const time = row.start ? (row.end ? row.start + '–' + row.end : row.start + ' · fin por definir') : 'Sin hora';
  const conflict = state.marked.has(row.id);
  const tight = !conflict && state.tightIds.has(row.id);
  return '<div class="cp-event ' + (conflict ? 'cp-conflict ' : tight ? 'cp-tight ' : '') + (!row.start || !row.end ? 'cp-pending' : '') + '" style="--act:' + C[a.cat] + '"><span class="cp-event-time">' + cpEscape(time) + '</span><strong class="cp-event-name">' + cpEscape(a.name) + '</strong>' + (row.note ? '<p class="cp-event-note">' + cpEscape(row.note) + '</p>' : '') + (row.hint && !row.end ? '<p class="cp-event-note">' + cpEscape(row.hint) + '</p>' : '') + (conflict ? '<span class="cp-status">⚠ Conflicto de horario</span>' : tight ? '<span class="cp-status cp-tight-msg">⏱ Margen de traslado ajustado</span>' : '') + (a.status ? '<span class="cp-status">' + cpEscape(a.status) + '</span>' : '') + '<div class="cp-event-tools"><button type="button" data-cp-edit="' + row.id + '" aria-label="Editar ' + cpEscape(a.name) + '">Editar</button><button type="button" data-cp-delete="' + row.id + '" aria-label="Quitar ' + cpEscape(a.name) + '">Quitar</button></div></div>';
}

function cpRenderDayTabs(view) {
  const tabs = [['all', 'Semana'], ...ds.map((d, i) => [String(i), d[0] + ' ' + d[1]])];
  $('cp-day-tabs').innerHTML = tabs.map(([valKey, label]) => '<button type="button" class="cp-day-tab" data-cp-daytab="' + valKey + '" aria-pressed="' + (view === valKey) + '">' + label + '</button>').join('');
}

function cpRenderCalendar() {
  const view = $('cp-view').value || 'all';
  const state = cpAnalyze(cpRows);
  const shown = view === 'all' ? [0, 1, 2, 3, 4, 5, 6] : [Number(view)];
  cpRenderDayTabs(view);
  $('cp-week').classList.toggle('cp-single', view !== 'all');
  $('cp-week').innerHTML = shown.map((d) => {
    const items = cpSorted(cpRows.filter((r) => r.day === d));
    const timed = items.filter((r) => r.start);
    const pending = items.filter((r) => !r.start);
    return '<div class="cp-day"><div class="cp-day-heading"><div><small>' + ds[d][0] + ' · ' + ds[d][2] + '</small><b>' + ds[d][1] + '</b></div><span class="cp-day-count">' + items.length + ' plan' + (items.length === 1 ? '' : 'es') + '</span></div><div class="cp-day-items">' + (items.length ? timed.map((r) => cpEventCard(r, state)).join('') + (pending.length ? '<div class="cp-pending-heading">Por asignar hora</div>' + pending.map((r) => cpEventCard(r, state)).join('') : '') : '<div class="cp-day-empty">Sin actividades</div>') + '</div></div>';
  }).join('');

  $('cp-n').textContent = cpRows.length;
  const requiredKeys = Object.keys(CP_REQUIRED);
  $('cp-cover').textContent = requiredKeys.filter((k) => state.covered.has(k)).length + '/' + requiredKeys.length;
  const hours = Math.floor(state.minutes / 60);
  const remainder = state.minutes % 60;
  $('cp-hours').textContent = hours + ' h' + (remainder ? ' ' + remainder + ' min' : '');
  $('cp-conflicts').textContent = state.pairs.length;
  $('cp-conf-stat').classList.toggle('cp-danger', state.pairs.length > 0);
  $('cp-coverage').innerHTML = Object.entries(CP_REQUIRED).map(([k, n]) => '<span class="' + (state.covered.has(k) ? 'done' : '') + '">' + (state.covered.has(k) ? '✓ ' : '○ ') + cpEscape(n) + '</span>').join('');
  $('cp-calendar-summary').textContent = cpRows.length ? (state.partial ? state.partial + ' de ' + cpRows.length + ' actividades tienen hora o fin pendiente. ' : 'Todas las actividades tienen inicio y fin. ') + (cpSaved ? 'Plan guardado en este navegador.' : 'No se pudo guardar en este navegador; exporta el calendario.') : 'Tu calendario está vacío. Elige actividades o carga una propuesta.';

  const alertItems = state.pairs.map(([a, b]) => {
    const aa = cpGetActivity(a.key);
    const ab = cpGetActivity(b.key);
    return ds[a.day][3] + ': ' + (aa ? aa.name : a.key) + ' coincide con ' + (ab ? ab.name : b.key) + '.';
  }).concat(state.warnings);

  $('cp-calendar-alerts').innerHTML = alertItems.length ? '<details class="cp-warning" ' + (state.pairs.length ? 'open' : '') + '><summary>' + alertItems.length + ' aviso' + (alertItems.length === 1 ? '' : 's') + ' de planificación</summary><ul>' + alertItems.map((w) => '<li>' + cpEscape(w) + '</li>').join('') + '</ul></details>' : '';
  const empty = cpRows.length === 0;
  $('cp-export').disabled = empty;
  $('cp-share').disabled = empty;
  $('cp-export-json').disabled = empty;
}

function cpRefresh() {
  cpPersist();
  cpCatalogRender();
  cpRenderCalendar();
  cpEditorWarnings();
}

function cpImportTemplate() {
  if (cpRows.length && !window.confirm('¿Sustituir tu plan personal por la propuesta elegida?')) return;
  cpRows = cpTemplateRows($('cp-template').value);
  cpResetEditor();
  cpRefresh();
  cpDisplayMessage('Propuesta cargada. Puedes editar o quitar cualquier actividad.');
}

function cpSubmit(e) {
  e.preventDefault();
  if (!cpSelected) { cpDisplayMessage('Selecciona una actividad.', true); return; }
  const r = cpEditorRow();
  if (!cpAllowed(r.key, r.day) || !Number.isInteger(r.day)) { cpDisplayMessage('Selecciona una fecha válida para esta actividad.', true); return; }
  if ((r.start && !cpTime(r.start)) || (r.end && !cpTime(r.end)) || (r.end && (!r.start || cpMinutes(r.end) <= cpMinutes(r.start)))) {
    cpDisplayMessage('Revisa las horas: el fin debe ser posterior al inicio del mismo día.', true);
    return;
  }
  if (!cpEdit && cpRows.length >= 500) { cpDisplayMessage('El calendario admite hasta 500 actividades.', true); return; }
  if (cpRows.some((x) => x.id !== cpEdit && x.key === r.key && x.day === r.day && x.start === r.start && x.end === r.end)) {
    cpDisplayMessage('Esta actividad ya está programada con la misma fecha y horario.', true);
    return;
  }
  const edit = !!cpEdit;
  if (edit) {
    r.id = cpEdit;
    cpRows = cpRows.map((x) => (x.id === cpEdit ? r : x));
  } else {
    r.id = cpNewId();
    cpRows.push(r);
  }
  if ($('cp-view').value !== 'all') $('cp-view').value = String(r.day);
  cpResetEditor();
  cpRefresh();
  cpDisplayMessage(edit ? 'Cambios guardados.' : 'Actividad agregada a tu calendario.');
}

function cpRemove(id) {
  if (cpEdit === id) cpResetEditor();
  const r = cpRows.find((x) => x.id === id);
  if (!r) return;
  const a = cpGetActivity(r.key);
  cpRows = cpRows.filter((x) => x.id !== id);
  cpRefresh();
  cpDisplayMessage((a ? a.name : r.key) + ' se quitó del calendario.');
}

function cpDownloadBlob(content, filename, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

function cpExport() {
  if (!cpRows.length) return;
  cpDownloadBlob(cpICS(cpRows, cpCustom), 'mi_plan_cali_2026.ics', 'text/calendar;charset=utf-8');
}

function cpExportJson() {
  if (!cpRows.length) return;
  const usedCustom = {};
  for (const r of cpRows) {
    if (Object.prototype.hasOwnProperty.call(cpCustom, r.key)) usedCustom[r.key] = cpCustom[r.key];
  }
  const payload = JSON.stringify({ v: 1, exportedAt: new Date().toISOString(), rows: cpRows, custom: usedCustom }, null, 2);
  cpDownloadBlob(payload, 'mi_plan_cali_2026.json', 'application/json;charset=utf-8');
  cpDisplayMessage('Plan exportado en JSON.');
}

function cpApplySharedPayload(payload) {
  cpCustom = { ...cpCustom, ...payload.custom };
  cpRows = payload.rows;
  cpPendingShare = null;
  $('cp-share-banner').hidden = true;
  if (history.replaceState) history.replaceState(null, '', location.pathname + location.search + '#mi-plan');
  cpResetEditor();
  cpRefresh();
  cpDisplayMessage('Se cargó el plan compartido (' + cpRows.length + ' actividades).');
}

function cpCheckSharedUrl() {
  const hash = location.hash || '';
  if (!hash.startsWith('#plan=')) return;
  const payload = cpDecodeShare(hash.slice(6));
  if (!payload || !payload.rows.length) {
    cpDisplayMessage('El enlace de plan compartido no es válido o está incompleto.', true);
    return;
  }
  if (cpRows.length === 0) {
    cpApplySharedPayload(payload);
  } else {
    cpPendingShare = payload;
    $('cp-share-count').textContent = payload.rows.length;
    $('cp-share-banner').hidden = false;
  }
}

async function cpShareUrl() {
  if (!cpRows.length) return;
  const token = cpEncodeShare(cpRows, cpCustom);
  const shareUrl = location.origin + location.pathname + '#plan=' + token;
  if (history.replaceState) history.replaceState(null, '', '#plan=' + token);
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(shareUrl);
      cpDisplayMessage('Enlace del plan copiado al portapapeles.');
      return;
    }
  } catch (e) { /* fallback below */ }
  window.prompt('Copia este enlace para compartir tu plan:', shareUrl);
  cpDisplayMessage('Enlace generado en la barra de direcciones.');
}

function cpSaveCustomActivity(e) {
  e.preventDefault();
  const key = cpNewCustomKey();
  const entry = cpValidCustomEntry(key, {
    name: $('cp-custom-name').value,
    cat: $('cp-custom-cat').value,
    loc: $('cp-custom-loc').value,
    desc: $('cp-custom-desc').value
  });
  if (!entry) {
    cpDisplayMessage('Escribe un nombre para tu actividad propia.', true);
    return;
  }
  cpCustom[key] = entry;
  $('cp-custom-form').reset();
  $('cp-custom-box').hidden = true;
  cpPersist();
  cpOpenEditor(key);
  cpDisplayMessage('Actividad propia creada. Elige fecha y horario para agregarla.');
}

function cpDeleteCustomActivity(key) {
  const entry = cpCustom[key];
  if (!entry) return;
  const usedCount = cpRows.filter((r) => r.key === key).length;
  if (usedCount && !window.confirm('"' + entry.name + '" está programada ' + usedCount + ' vez(ces) en tu calendario. ¿Eliminarla también del calendario?')) return;
  if (cpSelected === key) cpResetEditor();
  delete cpCustom[key];
  cpRows = cpRows.filter((r) => r.key !== key);
  cpRefresh();
  cpDisplayMessage('Se eliminó la actividad propia "' + entry.name + '".');
}

function cpInit() {
  $('cp-view').innerHTML = '<option value="all">Semana completa</option>' + ds.map((d, i) => '<option value="' + i + '">' + d[3] + '</option>').join('');
  $('cp-legend').innerHTML = Object.entries(CP_LABELS).map(([k, l]) => '<span><i style="--act:' + C[k] + '"></i>' + l + '</span>').join('') + '<span><i style="--act:#d85b37"></i>⚠ Solape</span><span><i style="--act:#e2a23b"></i>⏱ Traslado</span>';
  cpLoadStored();
  cpCheckSharedUrl();

  const isMobile = typeof window.matchMedia === 'function' && window.matchMedia('(max-width: 640px)').matches;
  if (isMobile) {
    $('cp-view').value = String(cpTodayIndex() ?? 1);
  }

  cpResetEditor();
  cpRenderCalendar();

  $('cp-catalog').addEventListener('click', (e) => {
    const delBtn = e.target.closest('[data-cp-custom-del]');
    if (delBtn) {
      e.stopPropagation();
      cpDeleteCustomActivity(delBtn.dataset.cpCustomDel);
      return;
    }
    const card = e.target.closest('[data-cp-key]');
    if (card) cpOpenEditor(card.dataset.cpKey);
  });
  $('cp-catalog').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('[data-cp-key]');
      if (card && !e.target.closest('[data-cp-custom-del]')) {
        e.preventDefault();
        cpOpenEditor(card.dataset.cpKey);
      }
    }
  });

  $('cp-search').addEventListener('input', cpCatalogRender);
  $('cp-category').addEventListener('change', cpCatalogRender);
  $('cp-form').addEventListener('submit', cpSubmit);
  $('cp-date').addEventListener('change', cpEditorWarnings);
  $('cp-start').addEventListener('input', cpEditorWarnings);
  $('cp-end').addEventListener('input', cpEditorWarnings);
  $('cp-cancel').addEventListener('click', () => { cpResetEditor(); cpDisplayMessage('Edición cancelada.'); });

  $('cp-week').addEventListener('click', (e) => {
    const edit = e.target.closest('[data-cp-edit]');
    const del = e.target.closest('[data-cp-delete]');
    if (edit) {
      const row = cpRows.find((r) => r.id === edit.dataset.cpEdit);
      if (row) cpOpenEditor(row.key, row);
    } else if (del) {
      cpRemove(del.dataset.cpDelete);
    }
  });

  $('cp-day-tabs').addEventListener('click', (e) => {
    const tab = e.target.closest('[data-cp-daytab]');
    if (!tab) return;
    $('cp-view').value = tab.dataset.cpDaytab;
    cpRenderCalendar();
  });

  $('cp-load').addEventListener('click', cpImportTemplate);
  $('cp-clear').addEventListener('click', () => {
    if (cpRows.length && !window.confirm('¿Eliminar todas las actividades de tu plan personal?')) return;
    cpRows = [];
    cpResetEditor();
    cpRefresh();
    cpDisplayMessage('Tu calendario está listo para empezar desde cero.');
  });
  $('cp-view').addEventListener('change', cpRenderCalendar);
  $('cp-export').addEventListener('click', cpExport);
  $('cp-share').addEventListener('click', cpShareUrl);
  $('cp-export-json').addEventListener('click', cpExportJson);
  $('cp-import-json-btn').addEventListener('click', () => $('cp-import-file').click());
  $('cp-import-file').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const payload = cpParsePayload(JSON.parse(String(reader.result || '')));
        if (!payload || !payload.rows.length) {
          cpDisplayMessage('El archivo JSON no contiene actividades válidas.', true);
          return;
        }
        if (cpRows.length && !window.confirm('¿Sustituir tu plan actual por el archivo importado (' + payload.rows.length + ' actividades)?')) return;
        cpApplySharedPayload(payload);
      } catch (err) {
        cpDisplayMessage('No se pudo leer el archivo JSON.', true);
      } finally {
        e.target.value = '';
      }
    };
    reader.readAsText(file);
  });

  $('cp-share-accept').addEventListener('click', () => { if (cpPendingShare) cpApplySharedPayload(cpPendingShare); });
  $('cp-share-dismiss').addEventListener('click', () => {
    cpPendingShare = null;
    $('cp-share-banner').hidden = true;
    if (history.replaceState) history.replaceState(null, '', location.pathname + location.search + '#mi-plan');
  });

  $('cp-custom-toggle').addEventListener('click', () => {
    const box = $('cp-custom-box');
    box.hidden = !box.hidden;
    if (!box.hidden) $('cp-custom-name').focus();
  });
  $('cp-custom-cancel').addEventListener('click', () => { $('cp-custom-box').hidden = true; $('cp-custom-form').reset(); });
  $('cp-custom-form').addEventListener('submit', cpSaveCustomActivity);

  $('cp-today').addEventListener('click', () => {
    const idx = cpTodayIndex();
    $('cp-view').value = String(idx ?? 0);
    cpRenderCalendar();
    cpDisplayMessage(idx === null ? 'Hoy está fuera del 26 dic. – 1 ene.; mostrando el primer día del viaje.' : 'Mostrando las actividades de hoy (' + ds[idx][3] + ').');
  });

  if (typeof window.addEventListener === 'function') {
    let beforePrint = 'all';
    window.addEventListener('beforeprint', () => {
      beforePrint = $('cp-view').value;
      $('cp-view').value = 'all';
      cpRenderCalendar();
    });
    window.addEventListener('afterprint', () => {
      $('cp-view').value = beforePrint;
      cpRenderCalendar();
    });
    window.addEventListener('hashchange', cpCheckSharedUrl);
  }
}

function initScrollSpy() {
  const navLinks = Array.from(document.querySelectorAll('.nav a[href^="#"]'));
  if (!navLinks.length || typeof IntersectionObserver === 'undefined') return;
  const byId = new Map(navLinks.map((a) => [a.getAttribute('href').slice(1), a]));
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        navLinks.forEach((a) => a.classList.remove('is-active'));
        const active = byId.get(entry.target.id);
        if (active) active.classList.add('is-active');
      }
    }
  }, { rootMargin: '-25% 0px -65% 0px' });
  document.querySelectorAll('main section[id]').forEach((sec) => observer.observe(sec));
}

function registerServiceWorker() {
  if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

function boot() {
  loadWeights();
  loadChecks();
  renderPlans();
  renderDates();
  renderAgenda();
  renderPrint();
  renderMatrix();
  renderWeights();
  renderRank();
  renderScores();
  renderEvents();
  renderPlaces();
  renderFields();
  calculate();
  renderChecks();
  cpInit();
  initScrollSpy();
  registerServiceWorker();

  $('plans').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-plan-index]');
    if (btn) setPlan(Number(btn.dataset.planIndex));
  });
  $('dates').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-day-index]');
    if (btn) setDay(Number(btn.dataset.dayIndex));
  });
  $('today-agenda').addEventListener('click', () => {
    const idx = cpTodayIndex();
    setDay(idx ?? 0);
  });
  $('resetBudget').addEventListener('click', () => {
    budgetDefs.forEach(([k, l, v]) => { $('b-' + k).value = v; });
    try { localStorage.removeItem(STORAGE_KEYS.budget); } catch (e) {}
    calculate();
  });
  $('resetWeights').addEventListener('click', () => {
    weights = [...DEFAULT_WEIGHTS];
    try { localStorage.removeItem(STORAGE_KEYS.weights); } catch (e) {}
    renderWeights();
    renderRank();
    renderProfile();
  });
  $('clearChecks').addEventListener('click', () => {
    checked = [];
    renderChecks();
  });
}

if (typeof document !== 'undefined') {
  boot();
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    ds,
    plans,
    activities,
    CP_CATALOG,
    CP_REQUIRED,
    CP_OFFICIAL,
    CP_ZONES,
    CP_DATES,
    CP_LABELS,
    cpWarnings,
    cpAnalyze,
    cpICS,
    cpEncodeShare,
    cpDecodeShare,
    cpParsePayload,
    cpValidRow,
    cpValidCustomEntry,
    cpAllowed,
    cpMinutes,
    cpTime
  };
}
