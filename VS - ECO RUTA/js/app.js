// ─── BASE DE DATOS DE ACCIONES ───────────────────────────────────────────────
const A = {
  casa: {
    agua: [
      { t: 'Cierra la llave al cepillarte', d: 'Ahorras hasta 12 litros por minuto.', dif: 'Fácil' },
      { t: 'Reutiliza el agua de enjuague', d: 'Úsala para regar plantas o limpiar pisos.', dif: 'Fácil' },
      { t: 'Revisa fugas en llaves y tuberías', d: 'Una gota por segundo desperdicia 30 litros al día.', dif: 'Fácil' },
      { t: 'Instala aireadores en las llaves', d: 'Reducen el flujo sin perder presión.', dif: 'Medio' },
      { t: 'Reduce el tiempo de ducha a 5 min', d: 'Configura un temporizador para recordarlo.', dif: 'Fácil' },
      { t: 'Llena el lavaplatos antes de usarlo', d: 'Evita lavados a medias que desperdician agua.', dif: 'Fácil' },
      { t: 'Riega plantas en la mañana o tarde', d: 'Minimiza la evaporación por el calor del día.', dif: 'Fácil' },
      { t: 'Instala un tinaco con llave de cierre', d: 'Evita derrames cuando se llena de más.', dif: 'Medio' },
      { t: 'Recolecta agua de lluvia', d: 'Usa cubetas o un sistema básico para regar el jardín.', dif: 'Medio' },
      { t: 'Descongela alimentos en el refrigerador', d: 'No uses el chorro del grifo para descongelar.', dif: 'Fácil' },
      { t: 'Usa la lavadora con carga completa', d: 'Una carga llena usa casi la misma agua que una a medias.', dif: 'Fácil' },
      { t: 'Instala un inodoro de doble descarga', d: 'Ahorra hasta 3 litros por uso con la descarga corta.', dif: 'Reto' },
    ],
    energia: [
      { t: 'Apaga las luces al salir', d: 'Crea el hábito desde hoy en cada habitación.', dif: 'Fácil' },
      { t: 'Desconecta aparatos en standby', d: 'Consumen energía incluso apagados.', dif: 'Fácil' },
      { t: 'Usa luz natural durante el día', d: 'Abre cortinas y reduce el uso de focos.', dif: 'Fácil' },
      { t: 'Lava ropa con agua fría', d: 'El 90% de la energía de la lavadora va en calentar agua.', dif: 'Fácil' },
      { t: 'Cambia focos a LED', d: 'Consumen hasta 80% menos energía que los incandescentes.', dif: 'Fácil' },
      { t: 'Regula la temperatura del refrigerador', d: 'Entre 3 y 5°C es lo ideal; más frío gasta más.', dif: 'Fácil' },
      { t: 'Usa una regleta con interruptor', d: 'Apaga varios aparatos de un solo golpe.', dif: 'Fácil' },
      { t: 'Ventila la casa antes de usar el AC', d: 'Abre ventanas en la noche para aprovechar el fresco.', dif: 'Fácil' },
      { t: 'Instala cortinas o persianas térmicas', d: 'Reducen la ganancia de calor en verano.', dif: 'Medio' },
      { t: 'Aprovecha el sol para secar ropa', d: 'Evita la secadora siempre que sea posible.', dif: 'Fácil' },
      { t: 'Cocina con tapa en las ollas', d: 'Reduce el tiempo de cocción y gasta menos gas.', dif: 'Fácil' },
      { t: 'Instala un panel solar básico', d: 'Para cargar dispositivos o calentar agua.', dif: 'Reto' },
    ],
    residuos: [
      { t: 'Separa orgánico e inorgánico', d: 'Usa dos contenedores distintos en casa.', dif: 'Fácil' },
      { t: 'Compostea restos de comida', d: 'Crea abono natural para tus plantas.', dif: 'Medio' },
      { t: 'Lleva bolsa reutilizable al mercado', d: 'Evita bolsas de plástico en cada compra.', dif: 'Fácil' },
      { t: 'Compra a granel cuando sea posible', d: 'Reduce el empaque innecesario.', dif: 'Medio' },
      { t: 'Reutiliza frascos y envases de vidrio', d: 'Úsalos para guardar alimentos o artículos pequeños.', dif: 'Fácil' },
      { t: 'Evita productos de un solo uso', d: 'Usa cubiertos, pajillas y platos reutilizables.', dif: 'Fácil' },
      { t: 'Repara antes de tirar', d: 'Costura, electrónica o muebles: busca cómo reparar primero.', dif: 'Medio' },
      { t: 'Dona ropa y objetos que ya no uses', d: 'Lleva a tianguis, centros de acopio o vecinos.', dif: 'Fácil' },
      { t: 'Separa pilas y electrónicos', d: 'Tienen puntos de recolección especiales; no van a la basura.', dif: 'Fácil' },
      { t: 'Reduce la compra de plásticos de un solo uso', d: 'Evalúa antes de comprar si viene en plástico innecesario.', dif: 'Medio' },
      { t: 'Crea un lombricompostero', d: 'Las lombrices procesan los residuos orgánicos en abono rico.', dif: 'Reto' },
      { t: 'Registra cuánto basura generas por semana', d: 'La conciencia del volumen motiva a reducir.', dif: 'Fácil' },
    ]
  },
  escuela: {
    agua: [
      { t: 'Reporta fugas en baños y bebederos', d: 'Informa al personal de mantenimiento.', dif: 'Fácil' },
      { t: 'Organiza una campaña de ahorro', d: 'Coloca recordatorios en baños y cocina.', dif: 'Fácil' },
      { t: 'Usa solo el agua necesaria', d: 'Al lavar manos, abre solo lo indispensable.', dif: 'Fácil' },
      { t: 'Crea un huerto con riego eficiente', d: 'Usa riego por goteo o botellas recicladas.', dif: 'Medio' },
      { t: 'Instala sensores en grifos del baño', d: 'Activan el agua solo cuando se necesita.', dif: 'Reto' },
      { t: 'Mide el consumo mensual de agua', d: 'Solicita el recibo y analízalo con el grupo.', dif: 'Medio' },
      { t: 'Usa cubetas al limpiar salones', d: 'Evita dejar las mangueras abiertas.', dif: 'Fácil' },
      { t: 'Crea un mural sobre el ciclo del agua', d: 'Educa a toda la comunidad escolar.', dif: 'Medio' },
      { t: 'Propón bebederos de presión en lugar de llave abierta', d: 'Reducen el desperdicio al beber.', dif: 'Reto' },
      { t: 'Organiza un "día sin desperdicio de agua"', d: 'Reto semanal para todo el plantel.', dif: 'Fácil' },
      { t: 'Recoge agua de lluvia para el jardín escolar', d: 'Un tinaco o cubetas en el patio bastan para empezar.', dif: 'Medio' },
      { t: 'Analiza la calidad del agua local', d: 'Proyecto de ciencias: mide cloro, pH y turbidez.', dif: 'Reto' },
    ],
    energia: [
      { t: 'Apaga proyectores y computadoras', d: 'Al terminar la clase, deja todo apagado.', dif: 'Fácil' },
      { t: 'Usa ventilación natural', d: 'Abre ventanas antes de encender el aire.', dif: 'Fácil' },
      { t: 'Campaña "apaga y gana"', d: 'Premia al salón que más ahorra energía.', dif: 'Fácil' },
      { t: 'Revisa el estado del aislamiento', d: 'Puertas y ventanas bien selladas ahorran energía.', dif: 'Medio' },
      { t: 'Cambia luminarias a LED en aulas', d: 'Presenta la propuesta a la dirección con datos de ahorro.', dif: 'Reto' },
      { t: 'Crea un club de eficiencia energética', d: 'Alumnos monitorean y proponen mejoras.', dif: 'Medio' },
      { t: 'Instala paneles solares en el techo', d: 'Proyecto a largo plazo: presenta ante el municipio o patrocinadores.', dif: 'Reto' },
      { t: 'Apaga los baños cuando no haya clases', d: 'Coordina con prefectura para apagar luces en recesos largos.', dif: 'Fácil' },
      { t: 'Usa ventiladores en lugar del aire acondicionado', d: 'Consumen hasta 10 veces menos energía.', dif: 'Fácil' },
      { t: 'Organiza un taller de energías renovables', d: 'Invita a un experto o usa recursos en línea.', dif: 'Medio' },
      { t: 'Compara facturas de energía mensualmente', d: 'Identifica patrones y propone reducirlos.', dif: 'Medio' },
      { t: 'Crea sombra natural con árboles', d: 'Planta árboles estratégicamente para reducir calor en aulas.', dif: 'Reto' },
    ],
    residuos: [
      { t: 'Instala contenedores de reciclaje', d: 'En aulas, pasillos y patios de la escuela.', dif: 'Medio' },
      { t: 'Reduce el uso de papel', d: 'Usa pizarrones digitales o imprime doble cara.', dif: 'Fácil' },
      { t: 'Organiza una feria de reciclaje', d: 'Invita a estudiantes a traer material reciclable.', dif: 'Medio' },
      { t: 'Compost escolar', d: 'Convierte residuos del comedor en abono para jardines.', dif: 'Medio' },
      { t: 'Prohíbe bolsas de plástico en la cooperativa', d: 'Propón el cambio ante las autoridades escolares.', dif: 'Reto' },
      { t: 'Crea objetos con material reciclado', d: 'Proyectos de arte o ciencias usando residuos.', dif: 'Fácil' },
      { t: 'Lleva tu propia botella de agua', d: 'Campaña para eliminar botellas de PET de un solo uso.', dif: 'Fácil' },
      { t: 'Separa pilas y electrónicos usados', d: 'Coloca un punto de acopio en la entrada.', dif: 'Fácil' },
      { t: 'Registra los residuos generados por semana', d: 'Pesa la basura y grafica los datos en clase.', dif: 'Medio' },
      { t: 'Intercambia libros y útiles usados', d: 'Organiza una "bolsa del libro" al inicio del año.', dif: 'Fácil' },
      { t: 'Evita loncheras con empaques desechables', d: 'Campaña de lunch sin basura: promueve envases reutilizables.', dif: 'Fácil' },
      { t: 'Instala un banco de semillas', d: 'Los alumnos intercambian y cultivan semillas de plantas nativas.', dif: 'Reto' },
    ]
  },
  comunidad: {
    agua: [
      { t: 'Reporta fugas en espacios públicos', d: 'Contacta al municipio para reparaciones.', dif: 'Fácil' },
      { t: 'Organiza talleres de captación de lluvia', d: 'Enseña a vecinos a recolectar agua pluvial.', dif: 'Medio' },
      { t: 'Promueve jardines con plantas nativas', d: 'Requieren menos riego y cuidan la biodiversidad.', dif: 'Medio' },
      { t: 'Limpia y protege fuentes de agua locales', d: 'Organiza jornadas de limpieza de ríos o canales.', dif: 'Medio' },
      { t: 'Crea una red de vecinos ahorradores de agua', d: 'Comparten tips, consumos y metas comunes.', dif: 'Fácil' },
      { t: 'Instala sistemas de riego comunitario eficiente', d: 'Para parques y jardines, usa goteo o temporizadores.', dif: 'Reto' },
      { t: 'Elabora un mapa de fugas en el barrio', d: 'Registra y reporta fugas visibles en calles y banquetas.', dif: 'Medio' },
      { t: 'Gestiona cisternas comunitarias', d: 'Para almacenar agua en zonas con tandeo o escasez.', dif: 'Reto' },
      { t: 'Promueve el uso de plantas xerófilas', d: 'Resisten la sequía y reducen el consumo de agua de riego.', dif: 'Fácil' },
      { t: 'Organiza brigadas de limpieza de drenajes', d: 'Drenajes obstruidos causan inundaciones y contaminación.', dif: 'Medio' },
      { t: 'Instala letreros de concienciación hídrica', d: 'En parques, lavaderos públicos y plazas.', dif: 'Fácil' },
      { t: 'Diseña un proyecto de humedal artificial', d: 'Filtra agua gris comunitaria de forma natural.', dif: 'Reto' },
    ],
    energia: [
      { t: 'Promueve el uso de transporte colectivo', d: 'Reduce emisiones por vehículo particular.', dif: 'Fácil' },
      { t: 'Gestiona alumbrado eficiente', d: 'Solicita focos LED en calles y parques.', dif: 'Medio' },
      { t: 'Organiza talleres de energía solar', d: 'Informa sobre paneles solares accesibles.', dif: 'Medio' },
      { t: 'Crea rutas peatonales y ciclistas', d: 'Promueve movilidad activa en tu colonia.', dif: 'Reto' },
      { t: 'Organiza carpooling vecinal', d: 'Comparte el auto con vecinos que van al mismo destino.', dif: 'Fácil' },
      { t: 'Instala paneles solares en edificios comunes', d: 'Para alumbrar áreas compartidas como pasillos o estacionamientos.', dif: 'Reto' },
      { t: 'Promueve el uso de bicicleta', d: 'Organiza ciclovías temporales o préstamo de bicicletas.', dif: 'Medio' },
      { t: 'Solicita apagado de letreros luminosos nocturnos', d: 'Reduce la contaminación lumínica y el consumo innecesario.', dif: 'Medio' },
      { t: 'Crea un banco comunitario de electrodomésticos eficientes', d: 'Préstamo de electrodomésticos de bajo consumo para vecinos.', dif: 'Reto' },
      { t: 'Organiza caminatas y eventos sin autos', d: 'Domingos sin carro, mercados a pie, eventos barriales.', dif: 'Fácil' },
      { t: 'Propón energía verde al municipio', d: 'Solicita que edificios públicos usen fuentes renovables.', dif: 'Reto' },
      { t: 'Educa sobre la huella de carbono', d: 'Talleres o folletos sobre cómo reducir emisiones desde casa.', dif: 'Fácil' },
    ],
    residuos: [
      { t: 'Instala centros de acopio', d: 'Para pilas, electrónicos y plásticos en puntos clave.', dif: 'Medio' },
      { t: 'Jornadas de limpieza comunitaria', d: 'Organiza grupos de vecinos los fines de semana.', dif: 'Fácil' },
      { t: 'Intercambio de objetos usados', d: 'Crea un mercado de trueque comunitario.', dif: 'Fácil' },
      { t: 'Compostaje colectivo', d: 'Un composter comunitario en el parque o jardín.', dif: 'Medio' },
      { t: 'Mapa de puntos limpios en la colonia', d: 'Identifica y difunde dónde depositar cada tipo de residuo.', dif: 'Fácil' },
      { t: 'Campaña contra la basura en la vía pública', d: 'Letreros, murales y brigadas de concientización.', dif: 'Fácil' },
      { t: 'Promueve el programa municipal de reciclaje', d: 'Informa a vecinos días, horarios y qué materiales aceptan.', dif: 'Fácil' },
      { t: 'Instala bebederos públicos', d: 'Reduce el consumo de botellas de PET de un solo uso.', dif: 'Reto' },
      { t: 'Crear una cooperativa de compostaje', d: 'Los vecinos llevan residuos orgánicos y reciben abono.', dif: 'Reto' },
      { t: 'Organiza brigadas de separación de basura', d: 'Apoya a familias a aprender la separación en sus hogares.', dif: 'Medio' },
      { t: 'Promueve el upcycling comunitario', d: 'Talleres para transformar residuos en muebles, arte u objetos útiles.', dif: 'Medio' },
      { t: 'Documenta y denuncia tiraderos clandestinos', d: 'Fotografía, registra y reporta al municipio para su limpieza.', dif: 'Medio' },
    ]
  }
};

// ─── ESTADO GLOBAL ────────────────────────────────────────────────────────────
let entorno = null;
let problema = null;
let estado = JSON.parse(localStorage.getItem('ecoruta_estado')) || {};
let filtro = 'todas';

// ─── SELECCIÓN DE ENTORNO ─────────────────────────────────────────────────────
function selectEntorno(v) {
  entorno = v;
  ['casa', 'escuela', 'comunidad'].forEach(k =>
    document.getElementById('e-' + k).classList.remove('selected')
  );
  document.getElementById('e-' + v).classList.add('selected');
  document.getElementById('btn-e').disabled = false;
}

// ─── SELECCIÓN DE PROBLEMA ────────────────────────────────────────────────────
function selectProblema(v) {
  problema = v;
  ['agua', 'energia', 'residuos'].forEach(k =>
    document.getElementById('p-' + k).classList.remove('selected')
  );
  document.getElementById('p-' + v).classList.add('selected');
  document.getElementById('btn-p').disabled = false;
}

// ─── NAVEGACIÓN ───────────────────────────────────────────────────────────────
function show(id) {
  ['entorno', 'problema', 'acciones'].forEach(s => {
    document.getElementById('screen-' + s).classList[s === id ? 'remove' : 'add']('hidden');
  });
}

function setStep(n) {
  ['s1', 's2', 's3'].forEach((s, i) => {
    const el = document.getElementById(s);
    el.classList.remove('active', 'done');
    if (i + 1 < n) el.classList.add('done');
    if (i + 1 === n) el.classList.add('active');
  });
}

function goToProblema() {
  if (!entorno) return;
  show('problema');
  setStep(2);
}

function goToAcciones() {
  if (!entorno || !problema) return;
  const key = entorno + '_' + problema;
  if (!estado[key]) {
    estado[key] = A[entorno][problema].map(() => false);
  }
  filtro = 'todas';
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('.filter-btn').classList.add('active');
  renderAcciones();
  show('acciones');
  setStep(3);
  const labels = {
    casa: '🏠 Casa', escuela: '🏫 Escuela', comunidad: '🌳 Comunidad',
    agua: '💧 Agua', energia: '⚡ Energía', residuos: '♻️ Residuos'
  };
  document.getElementById('summary-chips').innerHTML =
    `<span class="summary-chip">${labels[entorno]}</span>
     <span class="summary-chip">${labels[problema]}</span>`;
}

function goBack(to) {
  show(to);
  setStep(to === 'entorno' ? 1 : 2);
}

// ─── ACCIONES ─────────────────────────────────────────────────────────────────
function toggleAccion(i) {
  const key = entorno + '_' + problema;
  estado[key][i] = !estado[key][i];
  localStorage.setItem('ecoruta_estado', JSON.stringify(estado));
  renderAcciones();
}

function setFilter(f, btn) {
  filtro = f;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderAcciones();
}

function difClass(d) {
  return d === 'Fácil' ? 'dif-facil' : d === 'Medio' ? 'dif-medio' : 'dif-reto';
}

function renderAcciones() {
  const key = entorno + '_' + problema;
  const items = A[entorno][problema];
  const st = estado[key];
  const visIdx = filtro === 'todas'
    ? items.map((_, i) => i)
    : items.map((a, i) => a.dif === filtro ? i : -1).filter(i => i >= 0);

  document.getElementById('action-list').innerHTML = visIdx.map(i => {
    const a = items[i];
    return `
      <div class="action-item${st[i] ? ' done' : ''}" onclick="toggleAccion(${i})">
        <div class="check"><span class="check-mark">✓</span></div>
        <div class="action-text">
          <div class="action-title">${a.t}</div>
          <div class="action-desc">${a.d}</div>
          <div class="action-meta">
            <span class="difficulty ${difClass(a.dif)}">${a.dif}</span>
          </div>
        </div>
      </div>`;
  }).join('');

  const done = st.filter(Boolean).length;
  const pct = Math.round(done / items.length * 100);
  document.getElementById('prog-bar').style.width = pct + '%';
  document.getElementById('prog-label').textContent =
    `${done} de ${items.length} acciones completadas`;
  document.getElementById('count-badge').textContent = `${visIdx.length} acciones`;

  const congrats = document.getElementById('congrats-msg');
  const visibleDone = visIdx.length > 0 && visIdx.every(i => st[i]);
  if (visibleDone) congrats.classList.remove('hidden');
  else congrats.classList.add('hidden');
}