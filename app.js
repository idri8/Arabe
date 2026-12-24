'use strict';

// Teaching glyphs and spoken samples are separate so the display never changes the audio.
const letters = [
  ['أ','Alif','أَلِف'], ['ب','Ba','بَاء'], ['ت','Ta','تَاء'], ['ث','Tha','ثَاء'],
  ['ج','Yim','جِيم'], ['ح','Ḥa','حَاء'], ['خ','Ja','خَاء'], ['د','Dal','دَال'],
  ['ذ','Dhal','ذَال'], ['ر','Ra','رَاء'], ['ز','Zay','زَاي'], ['س','Sin','سِين'],
  ['ش','Shin','شِين'], ['ص','Ṣad','صَاد'], ['ض','Ḍad','ضَاد'], ['ط','Ṭa','طَاء'],
  ['ظ','Ẓa','ظَاء'], ['ع','Ain','عَيْن'], ['غ','Ghain','غَيْن'], ['ف','Fa','فَاء'],
  ['ق','Qaf','قَاف'], ['ك','Kaf','كَاف'], ['ل','Lam','ل'], ['م','Mim','مِيم'],
  ['ن','Nun','نُون'], ['هـ','Ha','هَاء'], ['و','Waw','وَاو'], ['ي','Ya','يَاء'],
].map(([ar, es, say]) => ({ar, es, say}));

const categories = {
  numeros: {label:'Números', icon:'numbers', items:[
    ['وَاحِد','Uno','1','1'], ['اِثْنَان','Dos','2','2'], ['ثَلَاثَة','Tres','3','3'],
    ['أَرْبَعَة','Cuatro','4','4'], ['خَمْسَة','Cinco','5','5'], ['سِتَّة','Seis','6','6'],
    ['سَبْعَة','Siete','7','7'], ['ثَمَانِيَة','Ocho','8','8'], ['تِسْعَة','Nueve','9','9'],
    ['عَشَرَة','Diez','10','10'], ['أَحَدَ عَشَر','Once','11','11'],
    ['اِثْنَا عَشَر','Doce','12','12'], ['ثَلَاثَةَ عَشَر','Trece','13','13'],
    ['أَرْبَعَةَ عَشَر','Catorce','14','14'], ['خَمْسَةَ عَشَر','Quince','15','15'],
    ['سِتَّةَ عَشَر','Dieciséis','16','16'], ['سَبْعَةَ عَشَر','Diecisiete','17','17'],
    ['ثَمَانِيَةَ عَشَر','Dieciocho','18','18'], ['تِسْعَةَ عَشَر','Diecinueve','19','19'],
    ['عِشْرُون','Veinte','20','20'], ['ثَلَاثُون','Treinta','30','30'],
    ['أَرْبَعُون','Cuarenta','40','40'], ['خَمْسُون','Cincuenta','50','50'],
    ['سِتُّون','Sesenta','60','60'], ['سَبْعُون','Setenta','70','70'],
    ['ثَمَانُون','Ochenta','80','80'], ['تِسْعُون','Noventa','90','90'], ['مِئَة','Cien','100','100'],
  ]},
  colores: {label:'Colores', icon:'palette', items:[
    ['أَحْمَر','Rojo','#e66467'], ['أَزْرَق','Azul','#549ae4'], ['أَخْضَر','Verde','#72b47a'],
    ['أَصْفَر','Amarillo','#ffd36b'], ['أَبْيَض','Blanco','#fff'], ['أَسْوَد','Negro','#283038'],
    ['بُرْتُقَالِيّ','Naranja','#f28a31'], ['وَرْدِيّ','Rosa','#ed92b7'],
    ['بَنَفْسَجِيّ','Morado','#9a72cf'], ['بُنِّيّ','Marrón','#936044'], ['رَمَادِيّ','Gris','#9299a1'],
  ]},
  animales: {label:'Animales', icon:'paw', items:[
    ['قِطّ','Gato','cat'], ['كَلْب','Perro','dog'], ['أَسَد','León','lion'],
    ['فِيل','Elefante','elephant'], ['أَرْنَب','Conejo','rabbit'], ['سَمَكَة','Pez','fish'],
    ['حِصَان','Caballo','horse'], ['بَقَرَة','Vaca','cow'], ['قِرْد','Mono','monkey'],
    ['خَرُوف','Oveja','sheep'], ['بَطَّة','Pato','duck'], ['سُلَحْفَاة','Tortuga','turtle'],
    ['عُصْفُور','Pájaro','bird'], ['دَجَاجَة','Gallina','hen'],
    ['زَرَافَة','Jirafa','giraffe'], ['نَمِر','Tigre','tiger'], ['دُبّ','Oso','bear'],
    ['ثَعْلَب','Zorro','fox'], ['تِمْسَاح','Cocodrilo','crocodile'], ['ثُعْبَان','Serpiente','snake'],
    ['بُومَة','Búho','owl'], ['حُوت','Ballena','whale'], ['قِرْش','Tiburón','shark'],
    ['فَرَاشَة','Mariposa','butterfly'], ['أُخْطُبُوط','Pulpo','octopus'], ['جَمَل','Camello','camel'],
  ]},
  familia: {label:'Familia', icon:'house', items:[
    ['أُمّ','Madre','person'], ['أَب','Padre','person'], ['أُخْت','Hermana','person'],
    ['أَخ','Hermano','person'], ['جَدَّة','Abuela','person'], ['جَدّ','Abuelo','person'],
    ['اِبْن','Hijo','person'], ['اِبْنَة','Hija','person'], ['حَفِيد','Nieto','person'],
    ['حَفِيدَة','Nieta','person'], ['عَمّ','Tío paterno','person'], ['عَمَّة','Tía paterna','person'],
    ['خَال','Tío materno','person'], ['خَالَة','Tía materna','person'], ['عَائِلَة','Familia','house'],
  ]},
};

for (const [key, cat] of Object.entries(categories)) {
  cat.items = cat.items.map(([ar, es, visual, number]) => ({ar, es, visual, number, say:ar, key}));
}

const screen = document.getElementById('screen');
const soundStatus = document.getElementById('sound-status');
const routes = ['letras','palabras','jugar','fichas','practicar'];
const allWords = Object.values(categories).flatMap(c => c.items);
const gameModes = {
  letras: {label:'Letras', icon:'book', prompt:'¿Cómo se llama esta letra?'},
  palabras: {label:'Palabras', icon:'cards', prompt:'¿Qué significa esta palabra?'},
  numeros: {label:'Números', icon:'numbers', prompt:'¿Cómo se dice este número?'},
  colores: {label:'Colores', icon:'palette', prompt:'¿Cómo se dice este color?'},
  parejas: {label:'Parejas', icon:'star', prompt:'Une cada palabra con su pareja.'},
  animales: {label:'Animales', icon:'paw', prompt:'¿Qué animal ves?'},
  dictado: {label:'Dictado', icon:'sound', prompt:'Escucha y elige la palabra.'},
  ordenar: {label:'Ordenar', icon:'cards', prompt:'Ordena las letras de derecha a izquierda.'},
};
let route = '';
let category = 'numeros';
let speechId = 0;
let audioTimer;
let currentSpeech;
let game;
let level = 2;
// Embedded drawings work without an emoji font or a network connection.
const animalIcons = {
  horse:'<path d="M6 20c.5-2.5 2-4.5 3-6l-3 1-3-2 5-5 2-5 2 2 3-2 1 3c3 2 4 5 4 9v5H6Z"/><path d="M12 9h.01m3-3c1 3 1 6 4 9"/>',
  cow:'<path d="M7 8C3 8 2 6 2 4c3 0 4 1 5 3m10 1c4 0 5-2 5-4-3 0-4 1-5 3M7 10 3 9c-1 3 2 4 4 4m10-3 4-1c1 3-2 4-4 4m-10 3v-5a5 5 0 0 1 10 0v5"/><rect x="6" y="15" width="12" height="5" rx="2.5"/><path d="M9 12h.01m6 0h.01m-5 5.5h.01m4 0h.01"/>',
  monkey:'<path d="M5.5 13a3 3 0 1 1 0-5m13 5a3 3 0 1 0 0-5"/><path d="M12 4c4 0 7 3 7 8.5a7 7 0 0 1-14 0C5 7 8 4 12 4Z"/><path d="M8 14c0-1 1-1.5 2-1.5h4c1 0 2 .5 2 1.5 0 1.5-1.5 3-4 3S8 15.5 8 14Zm1.5-4h.01m5 0h.01"/>',
  sheep:'<path d="M4 15c-2-1-2-4 0-5-.5-2 2-4 4-3 1-2 4-2 5 0 2.5-1 5 .5 5 3 2 1 2 4 0 5-1 2-3 2-4 1-2 2-4 2-6 0-2 1-3 .5-4-1Zm2 2v3m9-3v3"/><path d="M17 10c1-3 5-2 5 1v2c0 2-3 3-4 1m2-3h.01"/>',
  duck:'<path d="M3 12c.5 5 4.5 7 9 7 5 0 8-2 8-6 0-2-1-3-3-3l4-.5 1-2-4-.5a3 3 0 0 0-6 1.5V12c-2 1-6 1-9 0Z"/><path d="M8 15c2 2 5 2 7 0M16 7.5h.01"/>',
  turtle:'<path d="M4 15a7 7 0 0 1 14 0H4Zm14 0c0-2.5 2-4 3-3 .8 1.5.1 3-1.5 3H18ZM4 14l-2-1m5 2-1 3m9-3 1 3M8 15l1-3h4l1 3m-3-7v4"/>',
  bird:'<path d="M4 11c1 5 4 7 8 7s7-3 7-7l3-2-3-1a3 3 0 0 0-6 1v2l-9-3v3Z"/><path d="M7 11c1 3 2 4 5 4m4-6h.01m-6 9-1 2m4-2 1 2"/>',
  hen:'<path d="M3 10c0 5 3 8 8 8 4 0 7-2.5 7-7l4-2-4-1a3 3 0 0 0-6 1v3C8 14 6 12 3 10Z"/><path d="M13 6c-1-2 1-3 2-1 0-2 3-2 3 0l-1 2m-7 11-1 3m4-3 1 3m-7-8c1 2 3 3 5 2m3-6h.01"/>',
  giraffe:'<path d="m6 20 3-11V6l2 1 1-4m3 4 1-4m-5 4 5 1 4 3-2 2-4-1-1 8H6Zm2-4 3 1m-1-5 2 1m3-3h.01"/>',
  tiger:'<path d="M5 8C1 5 4 2 8 5a13 13 0 0 1 8 0c4-3 7 0 3 3 2 3 3 6 1 8-2 3-5 4-8 4s-6-1-8-4C2 14 3 11 5 8Zm5-3 2 4 2-4M4 11l3 1m-3 3 3-1m13-3-3 1m3 3-3-1m-7 0 2 1 2-1m-2 1v2m-3-6h.01m6 0h.01"/>',
  bear:'<path d="M6 8a3 3 0 1 1 3-4 10 10 0 0 1 6 0 3 3 0 1 1 3 4c2 2 2 4 2 6 0 4-3 6-8 6s-8-2-8-6c0-2 0-4 2-6Z"/><ellipse cx="12" cy="15" rx="3.5" ry="2.5"/><path d="M8 11h.01m8 0h.01m-5 3h2"/>',
  fox:'<path d="m3 4 6 4h6l6-4-1 9-8 7-8-7-1-9Zm2 10c3-2 5 0 7 3 2-3 4-5 7-3m-9-3h.01m4 0h.01m-3 7h2"/>',
  crocodile:'<path d="M2 11h6l2-4h5l2 3h5v5h-4l-2 3H6l-4-3v-4Zm1 3h18m-15 0 1 2 2-2 2 2 2-2 2 2 2-2m-5-4h.01m7 2h.01"/>',
  snake:'<path d="M20 6h-5a3 3 0 0 0 0 6h2a3.5 3.5 0 0 1 0 7H5a2 2 0 0 1 0-4h7m6-6h.01m2 0h2m0-1v2"/>',
  owl:'<path d="M5 8 4 4l5 2h6l5-2-1 4c2 2 2 5 1 8-1 3-4 5-8 5s-7-2-8-5c-1-3-1-6 1-8Z"/><circle cx="8.5" cy="11" r="2.5"/><circle cx="15.5" cy="11" r="2.5"/><path d="m11 14 1 2 1-2m-6 4 2 1m6 0 2-1"/>',
  whale:'<path d="M3 12c2-3 7-4 11 0l3 2c0-3 2-5 5-5 0 3-1 5-4 6-1 4-6 5-10 4-4-1-7-4-5-7Zm1 3h5m-1-2h.01M9 6V3m2 4 2-2M7 7 5 5"/>',
  shark:'<path d="M2 13c3-3 6-4 9-4l3-5 1 5 4 2 3-4v11l-3-4c-4 4-11 5-17 1v-2Zm1 1h5l2 2m-4-4h.01m7 0-1 3"/>',
  butterfly:'<path d="M12 11C8 5 3 3 2 7c-1 3 1 6 5 6-5 1-4 6-1 7 3 1 5-2 6-5 1 3 3 6 6 5 3-1 4-6-1-7 4 0 6-3 5-6-1-4-6-2-10 4Zm0 0v7m0-7-2-4m2 4 2-4"/>',
  octopus:'<path d="M6 13V9a6 6 0 0 1 12 0v4c0 3 2 3 3 1m-3 0c0 5 2 6 4 4M6 13c0 3-2 3-3 1m3 0c0 5-2 6-4 4m7-3c0 5-1 6-3 6m9-6c0 5 1 6 3 6m-6-5v5m-2-10h.01m4 0h.01"/>',
  camel:'<path d="M3 19v-5c0-2 2-3 3-5 1-2 3-1 4 1 1-3 4-2 5 0l2 1 1-6 2-1 2 2v2h-2v6l-3 2v4m-12 0v-4h9v4m6-14h.01"/>',
};
const icon = id => animalIcons[id]
  ? `<svg class="ico" aria-hidden="true" viewBox="0 0 24 24">${animalIcons[id]}</svg>`
  : `<svg class="ico" aria-hidden="true"><use href="#${id}"/></svg>`;
const arText = (text, klass='') => `<span class="ar ${klass}" lang="ar" dir="rtl">${text}</span>`;
const colorSwatch = color => `<span class="visual color" aria-hidden="true" style="--swatch:${color}"></span>`;
const wordVisual = word => {
  if (word.key === 'colores') return colorSwatch(word.visual);
  if (word.number) return `<bdi class="visual number" dir="ltr" aria-hidden="true">${word.number}</bdi>`;
  return `<span class="visual" aria-hidden="true">${icon(word.visual)}</span>`;
};
const shuffle = array => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

function clearSound({hideMessage = true} = {}) {
  speechId++;
  clearTimeout(audioTimer);
  window.speechSynthesis?.cancel();
  currentSpeech = null;
  document.querySelector('[data-playing]')?.removeAttribute('data-playing');
  if (hideMessage) {
    soundStatus.textContent = '';
    soundStatus.hidden = true;
  }
}
function soundMessage(message) {
  soundStatus.hidden = false;
  soundStatus.textContent = message;
}
function speak(item, button, {quiet = false} = {}) {
  if (!item) return;
  clearSound();
  const synth = window.speechSynthesis;
  const id = speechId;
  const voices = synth?.getVoices().filter(voice => /^ar(?:[-_]|$)/i.test(voice.lang)) ?? [];
  // A local voice can also work offline; prefer one when several Arabic voices are available.
  const voice = [...voices].sort((a,b) => Number(b.lang.toLowerCase() === 'ar-sa') - Number(a.lang.toLowerCase() === 'ar-sa') || Number(b.localService) - Number(a.localService))[0];
  if (!voice || typeof window.SpeechSynthesisUtterance !== 'function') {
    if (!quiet) soundMessage(`El navegador no tiene una voz en árabe disponible. Puedes seguir practicando sin audio.`);
    return;
  }
  // Speak only the Arabic letter name or Arabic word, never its Spanish label.
  const message = new SpeechSynthesisUtterance(item.say);
  currentSpeech = message;
  message.voice = voice;
  message.lang = 'ar-SA';
  message.rate = .83;
  const failure = () => {
    if (id !== speechId) return;
    clearSound();
    if (!quiet) soundMessage(`El audio no se pudo reproducir. Puedes seguir practicando sin audio.`);
  };
  button.setAttribute('data-playing','');
  message.onend = () => {
    if (id !== speechId) return;
    clearTimeout(audioTimer);
    currentSpeech = null;
    button.removeAttribute('data-playing');
  };
  message.onerror = failure;
  audioTimer = setTimeout(failure, 6000);
  try { synth.speak(message); } catch { failure(); }
}

function renderLetters() {
  screen.innerHTML = `<div class="section-head"><h2>El alfabeto</h2><span class="count">28 letras</span></div>
    <div class="grid" dir="rtl">${letters.map((item,i) => `<button type="button" class="tile" data-audio="${i}" aria-label="Escuchar ${item.es}">${arText(item.ar,'glyph')}<span class="sound-icon" aria-hidden="true">${icon('sound')}</span><span class="word-label">${item.es}</span></button>`).join('')}</div>`;
}
function renderWords() {
  const cat = categories[category];
  screen.innerHTML = `<div class="section-head"><h2>Mis primeras palabras</h2></div>
    <div class="categories" role="group" aria-label="Temas">${Object.entries(categories).map(([key, info]) => `<button type="button" class="chip" data-category="${key}" aria-pressed="${category === key}"><i aria-hidden="true">${icon(info.icon)}</i>${info.label}</button>`).join('')}</div>
    <div class="grid word-grid ${category}" dir="rtl" aria-label="${cat.label}">${cat.items.map((word,i) => `<button type="button" class="tile word-tile" data-audio="${i}" aria-label="Escuchar ${word.es}">
      <span class="sound-icon" aria-hidden="true">${icon('sound')}</span>${wordVisual(word)}
      ${arText(word.ar)}<span class="word-label" dir="ltr">${word.es}${word.number ? `<small aria-hidden="true">${word.number}</small>` : ''}</span></button>`).join('')}</div>`;
}

const answerGroups = ['بتث','جحخ','دذ','رز','سش','صض','طظ','عغ','فق','كه','ني','ألو'];
const plain = word => word.normalize('NFC').replace(/[\u064B-\u065F\u0670]/g,'');
const spellWords = allWords.filter(({ar}) => /^[ء-ي]{3,6}$/.test(plain(ar)) && !ar.includes('ّ'));

function shuffledTiles(letters, extra) {
  const chars = [...letters, ...(extra ? [extra] : [])];
  const mixed = shuffle(chars);
  if (mixed.slice(0,letters.length).join('') === letters.join('')) {
    const swap = mixed.findIndex(char => char !== mixed[0]);
    if (swap > 0) [mixed[0],mixed[swap]] = [mixed[swap],mixed[0]];
  }
  return mixed;
}
function newGame(mode) {
  const harder = level === 2;
  const allowed = item => harder || !item.number || (Number(item.number) >= 1 && Number(item.number) <= 10);
  if (mode === 'parejas') {
    const topical = Object.values(categories)[Math.floor(Math.random()*Object.keys(categories).length)].items;
    const words = shuffle((harder ? topical : allWords).filter(allowed)).slice(0,harder ? 6 : 4);
    game = {mode, ar:shuffle(words), es:shuffle(words), selected:null, matched:new Set(), feedback:''};
    return;
  }
  const pool = (mode === 'letras' ? letters : mode === 'ordenar' ? spellWords : categories[mode]?.items ?? allWords).filter(allowed);
  game = {mode, questions:shuffle(pool).slice(0,harder ? 8 : 5).map(item => {
    if (mode === 'ordenar') {
      const chars = Array.from(plain(item.ar));
      const extra = harder ? shuffle(Array.from('بتجدرسعفكمهوي').filter(c => !chars.includes(c)))[0] : '';
      return {item, chars, tiles:shuffledTiles(chars,extra)};
    }
    const similar = mode === 'letras' ? pool : categories[item.key].items;
    const wrong = shuffle(similar.filter(p => p !== item && allowed(p)));
    if (harder && item.number) wrong.sort((a,b) => Math.abs(a.number - item.number) - Math.abs(b.number - item.number));
    if (harder && mode === 'letras') {
      const group = answerGroups.find(set => set.includes(item.ar[0])) ?? '';
      wrong.sort((a,b) => Number(group.includes(b.ar[0])) - Number(group.includes(a.ar[0])));
    }
    return {item, options:shuffle([item,...wrong.slice(0,harder ? 3 : 2)])};
  }), turn:0, wrong:new Set(), right:false, firstTry:0, picked:[], attempted:false, hint:false};
}
function renderProgress(total, completed) {
  return `<div class="progress" aria-hidden="true" style="--steps:${total}">${Array.from({length:total},(_,i) => `<i ${i < completed ? 'data-past' : i === completed ? 'data-now' : ''}></i>`).join('')}</div>`;
}
function renderSummary(result) {
  return `<div class="summary"><div class="big-star" aria-hidden="true">★</div><h3 id="game-focus" tabindex="-1">¡Ronda completada!</h3><p>${result}</p></div><button class="next" data-restart type="button">Jugar otra vez ${icon('arrow')}</button>`;
}
function renderPairs() {
  const count = game.matched.size;
  return renderProgress(game.ar.length,count) + (count === game.ar.length ? renderSummary(`¡${count} parejas!`) : `
    <span class="question-count" id="game-focus" tabindex="-1">${count} DE ${game.ar.length}</span>
    <div class="pair-board">${['es','ar'].map(side => `<div class="pair-column" role="group" aria-label="${side === 'ar' ? 'Árabe' : 'Español'}">${game[side].map((item,i) => `<button type="button" class="answer" data-pair="${i}" data-side="${side}" aria-pressed="${game.selected?.side === side && game.selected?.item === item}" ${game.matched.has(item) ? 'data-right disabled' : ''}>${side === 'ar' ? arText(item.ar) : item.es}</button>`).join('')}</div>`).join('')}</div>
    <p class="feedback" role="status">${game.feedback}</p>`);
}
function renderQuiz() {
  const {mode,questions,turn} = game;
  const total = questions.length;
  if (turn >= total) return renderProgress(total,turn) + renderSummary(game.firstTry === total ? '¡Todas a la primera!' : `${game.firstTry} de ${total} a la primera.`);
  const {item,options} = questions[turn];
  const arabicAnswers = ['numeros','colores','animales','dictado'].includes(mode);
  const prompt = mode === 'numeros' ? `<bdi class="quiz-number" dir="ltr">${item.number}</bdi>` :
    mode === 'colores' ? `<span class="quiz-color" role="img" aria-label="${item.es}" style="--swatch:${item.visual}"></span>` :
    mode === 'animales' ? `<span class="quiz-animal" role="img" aria-label="${item.es}">${icon(item.visual)}</span>` :
    mode === 'dictado' ? `<div class="hear-actions"><button type="button" class="hear" data-audio="0">${icon('sound')} Escuchar</button><button type="button" class="hear" data-hint aria-expanded="${game.hint}">Pista</button></div><p class="dictation-hint" aria-live="polite" ${game.hint ? '' : 'hidden'}>${game.hint ? item.es : ''}</p>` :
    `${arText(item.ar)}<button type="button" class="hear" data-audio="0">${icon('sound')} Escuchar</button>`;
  return `${renderProgress(total,turn)}
    <span class="question-count" id="game-focus" tabindex="-1">RETO ${turn + 1} DE ${total}</span>
    <div class="prompt ${arabicAnswers ? 'visual-prompt' : ''}">${prompt}</div>
    <div class="answers ${arabicAnswers ? 'arabic-answers' : ''}" ${arabicAnswers ? 'dir="rtl"' : ''} role="group" aria-label="Respuestas">${options.map((opt,i) => `<button type="button" class="answer" data-answer="${i}">${arabicAnswers ? arText(opt.ar) : opt.es}</button>`).join('')}</div>
    <p class="feedback" role="status"></p><button class="next" data-next hidden type="button">${turn === total - 1 ? 'Ver resultado' : 'Siguiente'} ${icon('arrow')}</button>`;
}
function renderSpelling() {
  const {turn,questions,picked,right} = game;
  const total = questions.length;
  if (turn >= total) return renderProgress(total,turn) + renderSummary(game.firstTry === total ? '¡Todas a la primera!' : `${game.firstTry} de ${total} a la primera.`);
  const {item,chars,tiles} = questions[turn];
  return `${renderProgress(total,turn)}
    <span class="question-count" id="game-focus" tabindex="-1">RETO ${turn + 1} DE ${total}</span>
    <div class="prompt spelling-prompt"><strong>${item.es}</strong>${level === 1 && !right ? arText(item.ar) : right ? arText(item.ar) : ''}</div>
    <div class="spell-slots" dir="rtl" aria-label="Letras elegidas" role="status">${chars.map((_,i) => `<span>${picked[i] === undefined ? '' : arText(tiles[picked[i]])}</span>`).join('')}</div>
    <div class="spell-bank" dir="rtl" role="group" aria-label="Letras disponibles">${tiles.map((char,i) => `<button type="button" class="answer" data-tile="${i}" aria-disabled="${right || picked.includes(i)}">${arText(char)}</button>`).join('')}</div>
    <div class="spell-actions"><button type="button" class="hear" data-undo ${!picked.length || right ? 'disabled' : ''}>Quitar última</button><button type="button" class="hear" data-check ${picked.length !== chars.length || right ? 'disabled' : ''}>Comprobar</button></div>
    <p class="feedback" role="status">${right ? '¡Muy bien! ✦' : game.spellFeedback ?? ''}</p>
    <button class="next" data-next ${right ? '' : 'hidden'} type="button">${turn === total - 1 ? 'Ver resultado' : 'Siguiente'} ${icon('arrow')}</button>`;
}
function renderGame() {
  if (!game) newGame('letras');
  const {mode} = game;
  const count = mode === 'parejas' ? `${game.ar.length} parejas` : `${game.questions.length} retos`;
  screen.innerHTML = `<div class="section-head"><div><h2>¡A jugar!</h2><p>${gameModes[mode].prompt}</p></div><span class="count">${count}</span></div>
    <div class="game-levels" role="group" aria-label="Dificultad">${[1,2].map(n => `<button type="button" class="chip" data-level="${n}" aria-pressed="${n === level}">Nivel ${n}</button>`).join('')}</div>
    <div class="game-modes" role="group" aria-label="Tipo de juego">${Object.entries(gameModes).map(([key,item]) => `<button type="button" class="chip" data-mode="${key}" aria-pressed="${mode === key}">${icon(item.icon)}${item.label}</button>`).join('')}</div>
    <div class="game">${mode === 'parejas' ? renderPairs() : mode === 'ordenar' ? renderSpelling() : renderQuiz()}</div>`;
  if (mode !== 'parejas' && mode !== 'ordenar' && game.turn < game.questions.length && (game.right || game.wrong.size)) refreshAnswer();
}
function updateSpelling(focus) {
  screen.querySelector('.game').innerHTML = renderSpelling();
  screen.querySelector(focus)?.focus({preventScroll:true});
}
function choosePair(button) {
  const {side,pair} = button.dataset;
  const item = game[side][Number(pair)];
  if (game.matched.has(item)) return;
  if (!game.selected || game.selected.side === side) {
    game.selected = game.selected?.item === item ? null : {side,item};
    game.feedback = '';
  } else {
    if (game.selected.item === item) {
      game.matched.add(item);
      game.feedback = '¡Pareja encontrada!';
    } else game.feedback = '¡Casi! Prueba otra pareja.';
    game.selected = null;
  }
  const feedback = screen.querySelector('.feedback');
  if (game.matched.size === game.ar.length) {
    renderGame();
    screen.querySelector('#game-focus').focus({preventScroll:true});
    return;
  }
  const progress = screen.querySelectorAll('.progress i');
  progress.forEach((step,i) => {
    step.toggleAttribute('data-past',i < game.matched.size);
    step.toggleAttribute('data-now',i === game.matched.size);
  });
  screen.querySelector('.question-count').textContent = `${game.matched.size} DE ${game.ar.length}`;
  screen.querySelectorAll('[data-pair]').forEach(card => {
    const word = game[card.dataset.side][Number(card.dataset.pair)];
    card.disabled = game.matched.has(word);
    card.toggleAttribute('data-right',card.disabled);
    card.setAttribute('aria-pressed',String(game.selected?.side === card.dataset.side && game.selected?.item === word));
  });
  feedback.textContent = game.feedback;
  if (button.disabled) screen.querySelector(`[data-side="${side}"]:not(:disabled)`)?.focus({preventScroll:true});
}

function refreshAnswer() {
  screen.querySelectorAll('[data-answer]').forEach((button, i) => {
    const isCorrect = game.questions[game.turn].options[i] === game.questions[game.turn].item;
    button.toggleAttribute('data-wrong',game.wrong.has(i));
    button.toggleAttribute('data-right',game.right && isCorrect);
    button.setAttribute('aria-disabled',String(game.right || game.wrong.has(i)));
  });
  screen.querySelector('.feedback').textContent = game.right ? '¡Muy bien! ✦' : '¡Casi! Prueba otra opción.';
  screen.querySelector('[data-next]').hidden = !game.right;
}
function draw() {
  ({letras:renderLetters,palabras:renderWords,jugar:renderGame,fichas:renderWorksheets,practicar:renderPractice})[route]();
}
// Interactive worksheets are separate from the games and the print templates.
const practiceModes = {
  unir: {label:'Unir', ar:'صِلْ', icon:'cards', tint:'mint'},
  rodear: {label:'Rodear', ar:'ضَعْ دَائِرَةً', icon:'circle', tint:'peach'},
  completar: {label:'Completar', ar:'أَكْمِلْ', icon:'pencil', tint:'lav'},
  ordenar: {label:'Ordenar', ar:'رَتِّبْ', icon:'cards', tint:'lav'},
  repasar: {label:'Repasar', ar:'تَتَبَّعْ', icon:'pencil', tint:'mint'},
  prueba: {label:'Mini test', ar:'اِخْتِبَار', icon:'star', tint:'peach'},
};
let practice = null;
const practiceWords = key => key === 'todos' ? allWords : categories[key].items;
const practiceOptions = (item, pool, limit=4) => shuffle([item,...shuffle(pool.filter(other => other !== item)).slice(0,limit - 1)]);
const firstArabic = word => plain(word.ar)[0];
// Alif is one letter for recognition; completing a word still requires its exact spelling.
const circleInitial = word => firstArabic(word).replace(/[اإآٱ]/g,'أ');
const practiceIcon = item => {
  if (!item.key) return arText(item.ar);
  if (item.key === 'familia') return `<span class="practice-family">${icon(item.visual)}<strong>${item.es}</strong></span>`;
  return `<span class="practice-visual" role="img" aria-label="${item.number ?? item.es}">${wordVisual(item)}</span>`;
};
function newPractice(mode, topic = mode === 'unir' ? 'animales' : 'todos') {
  practice = {mode,topic,turn:0,score:0};
  resetPracticeTurn();
  const pool = practiceWords(topic);
  if (mode === 'unir') {
    const items = shuffle(pool).slice(0,4);
    Object.assign(practice,{pictures:shuffle(items), words:shuffle(items), paired:new Set(), selected:null});
  } else if (mode === 'rodear') {
    const initials = [...new Set(allWords.map(circleInitial))].filter(char => allWords.filter(item => circleInitial(item) === char).length >= 2);
    practice.questions = shuffle(initials).slice(0,5).map(char => {
      const matches = shuffle(allWords.filter(item => circleInitial(item) === char)).slice(0,2);
      const others = shuffle(allWords.filter(item => circleInitial(item) !== char)).slice(0,4);
      return {char,options:shuffle([...matches,...others])};
    });
  } else if (mode === 'completar') {
    practice.questions = shuffle(pool).slice(0,5).map(item => {
      const char = firstArabic(item);
      const distractors = Array.from(answerGroups.find(group => group.includes(char)) ?? '').filter(c => c !== char);
      const choices = [...new Set([...distractors,...shuffle(Array.from('أبتثجدذرسشعغفقكمهوي'))])].filter(c => c !== char);
      // Strip the hidden letter and its marks, not the marks on the remaining letters.
      return {item,char,tail:item.ar.replace(/^[\u0621-\u064A][\u064B-\u065F\u0670]*/,''),options:shuffle([char,...choices.slice(0,3)])};
    });
  } else if (mode === 'ordenar') {
    practice.questions = shuffle(pool.filter(item => /^[ء-ي]{2,7}$/.test(plain(item.ar)))).slice(0,5).map(item => {
      const chars = Array.from(plain(item.ar));
      return {item,chars,tiles:shuffledTiles(chars)};
    });
  } else if (mode === 'prueba') {
    const letter = shuffle(letters)[0];
    practice.questions = [{item:letter,options:practiceOptions(letter,letters)},...Object.values(categories).map(cat => {
      const pool = cat === categories.numeros ? cat.items.slice(0,10) : cat.items;
      const item = shuffle(pool)[0];
      return {item,options:practiceOptions(item,pool)};
    })];
  }
}
function resetPracticeTurn() {
  Object.assign(practice,{chosen:new Set(),wrong:new Set(),picked:[],solved:false,attempted:false,feedback:''});
}
function practiceButton(action, label, klass='hear', extra='') {
  return `<button class="${klass}" type="button" data-practice="${action}" ${extra}>${label}</button>`;
}
function practiceMenu() {
  return `<div class="section-head"><h2 id="practice-focus" tabindex="-1">Practicar</h2></div>
    <div class="practice-menu" dir="rtl">${Object.entries(practiceModes).map(([key, mode]) =>
      practiceButton('open',`<span class="practice-card-icon">${icon(mode.icon)}</span>${arText(mode.ar)}<strong dir="ltr">${mode.label}</strong>`,'practice-card',`data-value="${key}" style="--tint:var(--${mode.tint})"`)).join('')}</div>`;
}
function practiceTopicPicker() {
  if (!['unir','completar','ordenar'].includes(practice.mode)) return '';
  const options = [...(practice.mode === 'unir' ? [] : [['todos',{label:'Todos los temas'}]]), ...Object.entries(categories)];
  return `<select class="practice-select" id="practice-topic" aria-label="Tema">${options.map(([key,cat]) => `<option value="${key}" ${key === practice.topic ? 'selected' : ''}>${cat.label}</option>`).join('')}</select>`;
}
function renderPractice(focus = '') {
  if (!practice) screen.innerHTML = practiceMenu();
  else {
    const {mode} = practice;
    const info = practiceModes[mode];
    screen.innerHTML = `<div class="practice-top">${practiceButton('menu',`${icon('arrow')} Practicar`,'hear practice-back')}${practiceTopicPicker()}</div>
      <div class="game practice-game"><div class="practice-heading"><h2 id="practice-focus" tabindex="-1">${info.label}</h2>${arText(info.ar)}</div>
      <div id="practice-task">${practiceTask()}</div></div>`;
    if (mode === 'repasar') initTracing();
  }
  if (focus) screen.querySelector(focus)?.focus({preventScroll:true});
}
function practiceResult(count, total, pair=false) {
  return `${renderProgress(total,total)}<div class="summary"><div class="big-star" aria-hidden="true">★</div><h3 id="practice-round" tabindex="-1">¡Ficha completada!</h3><p>${pair ? `${count} parejas` : `${count} de ${total} a la primera`}</p></div>${practiceButton('restart',`Otra ficha ${icon('arrow')}`,'next')}`;
}
function practicePairBoard() {
  const {paired,pictures,words,selected} = practice;
  if (paired.size === pictures.length) return practiceResult(paired.size,pictures.length,true);
  return `${renderProgress(pictures.length,paired.size)}<span id="practice-round" class="question-count" tabindex="-1">${paired.size} / ${pictures.length}</span>
    <div class="practice-pair-board" dir="rtl">${[['words',words],['pictures',pictures]].map(([side,items]) =>
      `<div role="group" aria-label="${side === 'words' ? 'Palabras en árabe' : 'Pistas'}">${items.map((item,i) =>
        practiceButton('pair',`${side === 'words' ? arText(item.ar) : practiceIcon(item)}${paired.has(item) ? `<span class="pair-mark" aria-label="Pareja ${[...paired].indexOf(item)+1}">${[...paired].indexOf(item)+1}</span>` : ''}`,
          'answer practice-pair',`data-side="${side}" data-value="${i}" aria-pressed="${selected?.side === side && selected.item === item}" ${paired.has(item) ? 'data-right disabled' : ''}`)).join('')}</div>`).join('')}</div>`;
}
function practiceTrace() {
  const item = letters[practice.turn];
  return `<div class="trace-step" dir="rtl">${practiceButton('traceprev',icon('arrow'),'hear','aria-label="Letra anterior" ' + (practice.turn === 0 ? 'disabled' : ''))}
    <span id="practice-round" class="question-count" tabindex="-1" dir="ltr">${practice.turn + 1} / ${letters.length} · ${item.es}</span>
    ${practiceButton('tracenext',icon('arrow'),'hear','aria-label="Letra siguiente" ' + (practice.turn === letters.length-1 ? 'disabled' : ''))}</div>
    <div class="trace-page"><div class="trace-line" aria-hidden="true"></div>${arText(item.ar,'trace-model')}<canvas width="640" height="380" role="img" aria-label="Zona para repasar ${item.es} con el dedo"></canvas></div>
    <div class="spell-actions">${practiceButton('traceclear','Borrar')}${practiceButton('sound',`${icon('sound')} Escuchar`)}</div>`;
}
function practiceRound(q) {
  const {mode,solved,chosen,wrong,picked} = practice;
  const opts = (items, content, klass='') => `<div class="answers practice-answers ${klass}" role="group" aria-label="Respuestas" dir="rtl">${items.map((item,i) => practiceButton('option',content(item),'answer',`data-value="${i}" ${klass === 'circle-answers' ? `aria-pressed="${chosen.has(i)}"` : ''} ${wrong.has(i) ? 'data-wrong' : ''} ${solved && (q.item === item || q.char === item || (mode === 'rodear' && circleInitial(item) === q.char)) ? 'data-right' : ''} ${solved || (wrong.has(i) && mode !== 'rodear') ? 'aria-disabled="true"' : ''}`)).join('')}</div>`;
  if (mode === 'rodear') return `<div class="practice-prompt circle-prompt"><strong>Empiezan por</strong>${arText(q.char === 'ه' ? 'هـ' : q.char)}</div>${opts(q.options, item => arText(item.ar),'circle-answers')}
    <div class="spell-actions">${practiceButton('check','Comprobar','hear',!chosen.size || solved ? 'disabled' : '')}</div>`;
  if (mode === 'completar') return `<div class="practice-prompt">${practiceIcon(q.item)}${solved ? arText(q.item.ar) : `<span class="word-blank" dir="rtl">${arText('□' + q.tail)}</span>`}</div>${opts(q.options, item => arText(item),'letter-answers')}`;
  if (mode === 'ordenar') return `<div class="practice-prompt">${practiceIcon(q.item)}${solved ? arText(q.item.ar) : ''}</div>
    <div class="spell-slots practice-slots" dir="rtl" role="status" aria-label="Letras elegidas">${q.chars.map((_,i) => `<span>${picked[i] === undefined ? '' : arText(q.tiles[picked[i]])}</span>`).join('')}</div>
    <div class="spell-bank" dir="rtl" role="group" aria-label="Letras disponibles">${q.tiles.map((char,i) => practiceButton('tile',arText(char),'answer',`data-value="${i}" aria-disabled="${solved || picked.includes(i)}"`)).join('')}</div>
    <div class="spell-actions">${practiceButton('undo','Quitar última','hear',!picked.length || solved ? 'disabled' : '')}${practiceButton('check','Comprobar','hear',picked.length !== q.chars.length || solved ? 'disabled' : '')}</div>`;
  const isLetter = !q.item.key;
  return `<div class="practice-prompt">${isLetter ? `<strong>${q.item.es}</strong>` : practiceIcon(q.item)}</div>${opts(q.options,item => arText(item.ar),isLetter ? 'letter-answers' : '')}`;
}
function practiceTask() {
  const {mode,turn,questions,solved,feedback,score} = practice;
  if (mode === 'repasar') return practiceTrace();
  if (mode === 'unir') return practicePairBoard() + `<p class="feedback" id="practice-feedback" role="status">${feedback}</p>`;
  if (turn >= questions.length) return practiceResult(score,questions.length);
  return `${renderProgress(questions.length,turn)}<span id="practice-round" class="question-count" tabindex="-1">${turn + 1} / ${questions.length}</span>
    ${practiceRound(questions[turn])}<p class="feedback" id="practice-feedback" role="status">${feedback}</p>
    ${practiceButton('next',`${turn === questions.length - 1 ? 'Ver resultado' : 'Siguiente'} ${icon('arrow')}`,'next',solved ? '' : 'hidden')}`;
}
function refreshPractice(focus) {
  screen.querySelector('#practice-task').innerHTML = practiceTask();
  if (practice.mode === 'repasar') initTracing();
  if (focus) screen.querySelector(focus)?.focus({preventScroll:true});
}
function initTracing() {
  const canvas = screen.querySelector('.trace-page canvas');
  const ctx = canvas.getContext('2d');
  const clear = screen.querySelector('[data-practice="traceclear"]');
  let pointer = null;
  let last;
  ctx.strokeStyle = '#245e88';
  ctx.fillStyle = '#245e88';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  function point(e) {
    const b = canvas.getBoundingClientRect();
    return [(e.clientX-b.left)*canvas.width/b.width,(e.clientY-b.top)*canvas.height/b.height];
  }
  canvas.addEventListener('pointerdown', e => {
    if (pointer !== null || e.button !== 0) return;
    pointer = e.pointerId;
    canvas.setPointerCapture(pointer);
    last = point(e);
    ctx.beginPath();
    ctx.arc(...last,ctx.lineWidth/2,0,Math.PI*2);
    ctx.fill();
  });
  canvas.addEventListener('pointermove', e => {
    if (e.pointerId !== pointer) return;
    const next = point(e);
    ctx.beginPath();
    ctx.moveTo(...last);
    ctx.lineTo(...next);
    ctx.stroke();
    last = next;
  });
  for (const type of ['pointerup','pointercancel','lostpointercapture']) canvas.addEventListener(type,e => {
    if (e.pointerId === pointer) pointer = null;
  });
  clear.addEventListener('click',() => {
    ctx.clearRect(0,0,canvas.width,canvas.height);
  });
}
function handlePractice(button) {
  const {practice:action,value,side} = button.dataset;
  if (!action || button.getAttribute('aria-disabled') === 'true') return;
  const index = Number(value);
  if (action === 'open' || action === 'menu' || action === 'restart') {
    clearSound();
    if (action === 'menu') practice = null;
    else if (action === 'open') newPractice(value);
    else newPractice(practice.mode,practice.topic);
    return renderPractice('#practice-focus');
  }
  if (action === 'sound') return speak(letters[practice.turn],button);
  if (action === 'traceprev' || action === 'tracenext') {
    clearSound();
    practice.turn += action === 'traceprev' ? -1 : 1;
    return refreshPractice('#practice-round');
  }
  if (action === 'pair') {
    const item = practice[side][index];
    const {selected,paired} = practice;
    if (paired.has(item)) return;
    if (!selected || selected.side === side) {
      practice.selected = selected?.item === item ? null : {side,item};
      practice.feedback = '';
    } else {
      if (selected.item === item) paired.add(item);
      practice.feedback = selected.item === item ? '¡Pareja encontrada! ✓' : 'Prueba otra pareja.';
      practice.selected = null;
    }
    refreshPractice();
    const focus = paired.size === practice.pictures.length ? screen.querySelector('#practice-round') :
      screen.querySelector(`[data-side="${side}"][data-value="${value}"]:not(:disabled)`) ?? screen.querySelector(`[data-side="${side}"]:not(:disabled)`);
    focus?.focus({preventScroll:true});
    return;
  }
  const q = practice.questions?.[practice.turn];
  if (!q) return;
  if (action === 'next' && practice.solved) {
    practice.turn++;
    resetPracticeTurn();
    return refreshPractice('#practice-round');
  }
  if (practice.solved) return;
  if (action === 'tile') {
    if (!practice.picked.includes(index) && practice.picked.length < q.chars.length) practice.picked.push(index);
    practice.feedback = '';
    return refreshPractice(practice.picked.length === q.chars.length ? '[data-practice="check"]' : '[data-practice="tile"]:not([aria-disabled="true"])');
  }
  if (action === 'undo') {
    const i = practice.picked.pop();
    practice.feedback = '';
    return refreshPractice(`[data-practice="tile"][data-value="${i}"]`);
  }
  if (action === 'option' && practice.mode === 'rodear') {
    if (practice.chosen.has(index)) practice.chosen.delete(index);
    else practice.chosen.add(index);
    practice.wrong.clear();
    practice.feedback = '';
    return refreshPractice(`[data-practice="option"][data-value="${index}"]`);
  }
  let correct;
  if (action === 'check' && practice.mode === 'rodear') {
    const targets = q.options.map((item,i) => circleInitial(item) === q.char ? i : -1).filter(i => i !== -1);
    practice.wrong = new Set([...practice.chosen].filter(i => !targets.includes(i)));
    correct = practice.wrong.size === 0 && targets.every(i => practice.chosen.has(i));
  } else if (action === 'check' && practice.mode === 'ordenar') {
    correct = practice.picked.map(i => q.tiles[i]).join('') === q.chars.join('');
    if (!correct) practice.picked = [];
  } else if (action === 'option') {
    correct = q.options[index] === (q.char ?? q.item);
    if (!correct) practice.wrong.add(index);
  } else return;
  if (correct && !practice.attempted) practice.score++;
  if (!correct) practice.attempted = true;
  practice.solved = correct || practice.mode === 'prueba';
  practice.feedback = correct ? '¡Muy bien! ✓' : practice.mode === 'prueba' ? 'Incorrecto. ✓ indica la respuesta.' : practice.mode === 'rodear' && !practice.wrong.size ? 'Te falta alguna.' : 'Prueba otra vez.';
  refreshPractice(practice.solved ? '[data-practice="next"]' : action === 'option' ? '[data-practice="option"]:not([aria-disabled="true"])' : practice.mode === 'ordenar' ? '[data-practice="tile"]' : '[data-practice="check"]');
}
screen.addEventListener('change',event => {
  if (route !== 'practicar' || event.target.id !== 'practice-topic') return;
  newPractice(practice.mode,event.target.value);
  renderPractice('#practice-topic');
});

// Vocabulary and drawings for the one-page letter worksheets, in alphabet order.
// A fourth field marks nouns that take هٰذِهِ instead of هٰذَا.
const notebookLetters = [
  ['أَسَد','أَرْنَب','أُذُن','lion'], ['بَطَّة','بَاب','بَحْر','duck',1],
  ['تُفَّاحَة','تَاج','تَمْر','apple',1], ['ثَعْلَب','ثَوْب','ثَلْج','fox'],
  ['جَمَل','جَبَل','جَزَر','camel'], ['حِصَان','حُوت','حَلِيب','horse'],
  ['خَرُوف','خُبْز','خِيَار','sheep'], ['دَجَاجَة','دُبّ','دَفْتَر','hen',1],
  ['ذُرَة','ذِئْب','ذَهَب','corn',1], ['رُمَّان','رِيشَة','رَمْل','pomegranate'],
  ['زَرَافَة','زَهْرَة','زَيْت','giraffe',1], ['سَمَكَة','سَاعَة','سَحَاب','fish',1],
  ['شَمْس','شَجَرَة','شُبَّاك','sun',1], ['صَقْر','صُنْدُوق','صَحْن','falcon'],
  ['ضِفْدَع','ضِرْس','ضَوْء','frog'], ['طَائِرَة','طَبْل','طَاوُوس','plane',1],
  ['ظَرْف','ظَهْر','ظِلّ','envelope'], ['عُصْفُور','عِنَب','عَسَل','bird'],
  ['غَيْمَة','غَزَال','غُرَاب','cloud',1], ['فَرَاشَة','فِيل','فَاكِهَة','butterfly',1],
  ['قِطّ','قَلَم','قَمَر','cat'], ['كَلْب','كِتَاب','كُرَة','dog'],
  ['لَيْمُونَة','لَوْن','لَوْح','lemon',1], ['مِفْتَاح','مَوْز','مَاء','key'],
  ['نَحْلَة','نَجْمَة','نَخْلَة','bee',1], ['هِلَال','هَرَم','هُدْهُد','crescent'],
  ['وَرْدَة','وَرَقَة','وَلَد','rose',1], ['يَد','يَمَامَة','يَاقُوت','hand',1],
];
const notebookDoodles = {
  apple:'<path d="M12 8c-3-3-9-2-9 4 0 5 3 9 6 9l3-1 3 1c3 0 6-4 6-9 0-6-6-7-9-4Zm0 0c0-3-1-5-3-6m3 4c2-3 4-4 7-4-1 3-4 5-7 4Z"/><path d="M7 11c-1 1-1 2-1 3m9-2h.01m-6 0h.01m1 3q2 3 4 0"/>',
  corn:'<path d="M8 14C7 11 7 3 12 2c5 1 6 8 4 12m-4 8c-6-2-8-7-8-12 4 1 8 4 8 12Zm0 0c6-2 8-7 8-12-4 1-8 4-8 12ZM9 6h6m-7 3h8m-7 3h6m-3-9v12"/>',
  pomegranate:'<path d="M9 8 8 3l4 2 4-2-1 5c5 1 7 5 5 9-2 5-14 6-16 0-2-4 1-8 5-9Z"/><path d="M8 12q-2 1-2 4m4-3h.01m5 0h.01m-5 3q2 3 4 0"/>',
  sun:'<circle cx="12" cy="12" r="5.5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2M10 11h.01m4 0h.01m-4 3q2 2 4 0"/>',
  falcon:'<path d="M3 18q4-4 3-9C6 5 10 3 15 4l5 2 2 4-3-1-3 2q-3 6 2 9H6l-3-2Zm7-3q1 3 4 5m-2-12h.01m-2-2 3 .2m4 1 2 2"/>',
  frog:'<path d="M5 9c-6-4 1-10 5-5h4c4-5 11 1 5 5 6 6 2 11-7 11S-1 15 5 9Zm0 9-3 3h5m12-3 3 3h-5m-9-8q4 4 8 0M7 7h.01m10 0h.01"/>',
  plane:'<path d="m2 16 6-2.5 2.5-2-3-6 2-1 5 4c3-3 6-5 7-3s-2 6-6 9l.5 6-2 1-3-4-6 2-3-3Z"/><path d="m16 9 .9-.8m-4 1.8 .8-.8M2 10l3-2m1 14 4-1"/>',
  envelope:'<path d="M3 5q9-1 18 0v14q-10 1-18 0V5Zm0 1 9 8 9-8M3 18l6-6m12 6-6-6"/>',
  cloud:'<path d="M5 16c-5 0-5-8 1-8 0-5 8-6 10 0 6-2 9 8 3 8ZM8 19l-1 3m5-3-1 3m5-3-1 3"/><path d="M9 11h.01m5 0h.01m-4 2q2 2 4 0"/>',
  lemon:'<path d="M3 15c-1-4 5-10 10-10l3-1 1 2c5 4-1 12-7 14l-3 1-1-2-3-1v-3Zm12-10q0-4 6-4 0 4-5 5M6 14h.01m-.4 2h.01m3.4-5h.01"/>',
  key:'<path d="M14 13a5.6 5.6 0 1 0-3-3l-8 8v3h4v-2h3v-3l4-3Z"/><circle cx="16" cy="7" r="1.5"/>',
  bee:'<ellipse cx="15" cy="14" rx="6.5" ry="4.5"/><circle cx="6" cy="12" r="4"/><path d="M10 10C6 2 12 0 14 9 15 1 21 3 17 10m-12-2L3 4m4 4 2-4M5 12h.01m1 2 1-1m6-2 1 7m2-8 2 7m3-3 2 1"/>',
  crescent:'<path d="M17 3c-8 2-10 13-1 16 2 1 4 0 6-1-6 6-16 5-19-3C0 8 8 0 17 3Zm2 3v6m-3-3h6M4 2v4M2 4h4"/>',
  rose:'<path d="M6 5c3-4 13-4 13 3 0 4-3 6-7 6S5 9 6 5Zm0 1c3 1 5 3 6 8m7-8c-3 2-5 4-7 8m-3-8q3-3 6 0m-3 8v8m0-4C9 14 5 14 4 16c3 3 5 4 8 3m0 1c1-4 5-5 7-4-1 4-4 5-7 5"/>',
  hand:'<path d="M7 22v-4l-4-5c-1-2 1-3 2-2l3 2V6q0-2 2-2t2 2v5-8q0-2 2-2t2 2v8-6q0-2 2-2t2 2v8-4q0-2 2-2v8l-3 4v3H7Z"/>',
  sparkle:'<path d="m8 2 1.5 4.5L14 8 9.5 9.5 8 14 6.5 9.5 2 8l4.5-1.5L8 2Zm10 11 1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3Zm2-10v4m-2-2h4"/>',
};
const doodle = id => notebookDoodles[id] ? `<svg class="ico" aria-hidden="true" viewBox="0 0 24 24">${notebookDoodles[id]}</svg>` : icon(id);
const sheetWord = (category, name) => categories[category].items.find(item => item.es === name);
const printLetters = letters.map((letter,i) => ({id:`letra-${i+1}`, title:letter.es, letter, i}));
const workbook = [
  {id:'letras', title:'Letras', ar:'حُرُوفُ الْهِجَاءِ', icon:'book'},
  {id:'numeros', title:'Números del 1 al 10', ar:'الْأَعْدَادُ', icon:'numbers'},
  {id:'animales', title:'Animales', ar:'الْحَيَوَانَاتُ', icon:'paw', words:['Gato','Perro','Conejo','Vaca','Pato','Tortuga']},
  {id:'familia', title:'Familia', ar:'الْعَائِلَةُ', icon:'house', words:['Madre','Padre','Hermana','Hermano','Abuela','Abuelo']},
  {id:'colores', title:'Colores', ar:'الْأَلْوَانُ', icon:'palette', words:['Rojo','Azul','Verde','Amarillo','Blanco','Negro']},
  {id:'prueba', title:'Mini examen', ar:'اخْتِبَارٌ صَغِيرٌ', icon:'star'},
  {id:'soluciones', title:'Soluciones', ar:'إِجَابَاتُ الِاخْتِبَارِ', icon:'check'},
];
const sheetLink = id => `./fichas/${id}.pdf`;
const illustratedSheetPdf = './fichas-arabe-a4.pdf?v=24';
const letterPdf = id => `${sheetLink(id)}?v=24`;
const worksheetPageTitles = ['Vocabulario y caligrafía', 'Práctica'];
const worksheetPageDescriptions = ['vocabulario y caligrafía', 'siete ejercicios'];
let worksheetLetter = 0;
let worksheetPage = 0;
let worksheetBook;
let worksheetRender = 0;

function loadWorksheetViews() {
  return worksheetBook ??= fetch('./fichas-vistas-v24.json').then(r => {
    if (!r.ok) throw Error('No se han cargado las fichas');
    return r.json();
  }).catch(error => { worksheetBook = undefined; throw error; });
}
function updateWorksheetPreview() {
  const ticket = ++worksheetRender;
  const {id,letter} = printLetters[worksheetLetter];
  const heading = screen.querySelector('.worksheet-selected');
  const summary = screen.querySelector('.worksheet-summary-letter');
  const img = screen.querySelector('.worksheet-image');
  const status = screen.querySelector('.worksheet-preview-status');
  const download = screen.querySelector('.worksheet-letter-pdf');
  heading.innerHTML = `${arText(worksheetGlyph(letter))} <span>${letter.es}</span>`;
  summary.innerHTML = arText(worksheetGlyph(letter));
  for (const button of screen.querySelectorAll('[data-worksheet-letter]'))
    button.setAttribute('aria-pressed', String(Number(button.dataset.worksheetLetter) === worksheetLetter));
  for (const button of screen.querySelectorAll('[data-worksheet-page]'))
    button.setAttribute('aria-pressed', String(Number(button.dataset.worksheetPage) === worksheetPage));
  download.href = letterPdf(id);
  download.download = `${id}.pdf`;
  download.setAttribute('aria-label', `Abrir ficha de ${letter.es}, PDF A4 de dos páginas`);
  img.hidden = true;
  img.removeAttribute('src');
  status.textContent = 'Cargando vista…';
  status.hidden = false;
  const showError = () => {
    if (ticket !== worksheetRender || !img.isConnected) return;
    status.textContent = 'No se pudo mostrar la vista. La ficha se puede abrir en PDF.';
  };
  loadWorksheetViews().then(views => {
    if (ticket !== worksheetRender || !img.isConnected) return;
    const page = views[worksheetLetter]?.[worksheetPage];
    if (typeof page !== 'string' || !page) return showError();
    img.alt = `Ficha de ${letter.es}, página ${worksheetPage + 1}: ${worksheetPageDescriptions[worksheetPage]}. El documento completo está en el PDF.`;
    img.onerror = showError;
    img.onload = () => {
      if (ticket !== worksheetRender || !img.isConnected) return;
      status.hidden = true;
      img.hidden = false;
    };
    img.src = `data:image/webp;base64,${page}`;
  }).catch(showError);
}
const worksheetGlyph = letter => letter.ar === 'هـ' ? 'ه' : letter.ar;
function renderWorksheets() {
  screen.innerHTML = `<div class="section-head worksheet-heading"><h2>Fichas para imprimir</h2></div>
    <a class="worksheet-pdf worksheet-practice" href="#practicar">${icon('pencil')} Practicar en la app ${icon('arrow')}</a>
    <a class="worksheet-pdf" href="${illustratedSheetPdf}" target="_blank" rel="noopener">${icon('download')} <span class="worksheet-title">Cuaderno ilustrado<small>63 páginas</small></span><span class="worksheet-a4">PDF A4</span></a>
    <details class="notebook-picker"><summary>${icon('book')}<span>Fichas por letra</span><small aria-label="28 letras">28</small><span class="worksheet-summary-letter" aria-hidden="true"></span></summary>
      <div class="notebook-letters" dir="rtl" role="group" aria-label="Elige una letra">${printLetters.map(({letter,i}) => `<button type="button" data-worksheet-letter="${i}" aria-label="Ver ficha de ${letter.es}" aria-pressed="false">${arText(worksheetGlyph(letter))}<small lang="es" dir="ltr">${letter.es}</small></button>`).join('')}</div>
    </details>
    <section class="worksheet-preview" aria-label="Vista de la ficha por letra">
      <header class="worksheet-preview-head"><h3 class="worksheet-selected" aria-live="polite"></h3><a class="worksheet-letter-pdf" href="${letterPdf(printLetters[worksheetLetter].id)}" data-pdf-viewer download>${icon('book')}<span>Abrir PDF<small>2 páginas A4</small></span></a></header>
      <div class="worksheet-view-picker" role="group" aria-label="Páginas de la ficha">${worksheetPageTitles.map((title,i) => `<button type="button" data-worksheet-page="${i}" aria-pressed="false"><span>${i+1}</span>${title}</button>`).join('')}</div>
      <div class="worksheet-paper"><p class="worksheet-preview-status" role="status" hidden></p><img class="worksheet-image" width="798" height="1129" alt="" hidden></div>
    </section>
    <h3 class="worksheet-topics">Repaso y fichas por tema</h3>
    <ul class="worksheet-list">${workbook.map(sheet => `<li><a class="worksheet-button" href="${sheetLink(sheet.id)}" target="_blank" rel="noopener" aria-label="Abrir ficha de ${sheet.title}, PDF de 1 página"><span class="worksheet-icon">${icon(sheet.icon)}</span><span class="worksheet-title">${sheet.title}<small>1 página</small></span>${icon('printer')}</a></li>`).join('')}</ul>`;
  screen.querySelector('.notebook-picker').addEventListener('click', event => {
    const choice = event.target.closest('[data-worksheet-letter]');
    if (!choice) return;
    worksheetLetter = Number(choice.dataset.worksheetLetter);
    worksheetPage = 0;
    const picker = event.currentTarget;
    picker.open = false;
    picker.querySelector('summary').focus();
    updateWorksheetPreview();
  });
  screen.querySelector('.worksheet-view-picker').addEventListener('click', event => {
    const choice = event.target.closest('[data-worksheet-page]');
    if (!choice) return;
    worksheetPage = Number(choice.dataset.worksheetPage);
    updateWorksheetPreview();
  });
  updateWorksheetPreview();
}
const ruledPaper = `<svg class="nb-paper" aria-hidden="true" viewBox="0 0 184 272" preserveAspectRatio="none"><path d="${Array.from({length:38},(_,i)=>`M0 ${7+i*7}h184`).join('')}"/><path class="nb-margin" d="M181 0v272"/></svg>`;
const stampCloud = `<svg viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true"><path d="M11 43Q4 44 3 35Q-1 27 6 23Q1 10 13 10Q19 0 28 7Q38 0 46 7Q55 0 63 7Q74 1 81 8Q96 4 96 17Q103 24 96 30Q103 42 89 43Q84 50 76 44Q66 51 58 44Q48 50 40 44Q30 51 22 44Q16 48 11 43Z"/></svg>`;
const nbNum = n => `<bdi class="nb-num" dir="ltr">${n}</bdi>`;
const nbLine = '<span class="nb-line" aria-hidden="true"></span>';
const nbGuide = '<span class="nb-guide" aria-hidden="true"></span>';
function printPage(kind, title, subtitle, content, folio, picture='pencil') {
  return `<article class="print-page ${kind}" lang="ar" dir="rtl">${ruledPaper}
    <header class="nb-head"><div class="nb-sticker">${doodle(picture)}${doodle('sparkle')}</div><div class="nb-title">${stampCloud}<h1>${title}</h1></div><div class="nb-sticker nb-sticker-left">${doodle('pencil')}${doodle('star')}</div></header>
    <div class="nb-sub"><span>${subtitle}</span><div><label>الِاسْمُ ${nbLine}</label><label>التَّارِيخُ ${nbLine}</label></div></div>
    <div class="nb-content">${content}</div>
    <footer class="nb-foot"><span>${doodle('star')} دَفْتَرِي الْعَرَبِيُّ</span>${nbNum(folio)}</footer></article>`;
}
function nbBlock(num, title, prompt, body, cls='') {
  return `<section class="nb-block ${cls}"><h2>${nbNum(num)} ${title}</h2>${prompt ? `<p>${prompt}</p>` : ''}${body}</section>`;
}
const nbGrid = (...blocks) => `<div class="nb-grid">${blocks.join('')}</div>`;
const nbAnswer = options => `<div class="nb-options">${options.map(ar => `<span>${ar}</span>`).join('')}</div>`;
const nbPictureWord = ([word,visual]) => `<span class="nb-picture-word">${doodle(visual)} ${word}</span>`;
const stripMarks = str => str.normalize('NFC').replace(/\p{M}/gu,'');
const partial = str => str.replace(/^\p{L}\p{M}*/u,'');
const nbLettersSplit = str => [...stripMarks(str)];
// Use a repeatable reordering, not one which can spell the answer as printed.
const nbScramble = str => { const chars = nbLettersSplit(str); return chars.slice(1).concat(chars[0]); };
function nbMatch(pairs) {
  // Rotate the words so no photo sits directly beside its own answer.
  const indexes = pairs.map((_,i)=>(i+1)%pairs.length);
  return `<div class="nb-match">${pairs.map(([,picture],i) => `<div><span>${doodle(picture)}</span><b></b><b></b><span>${pairs[indexes[i]][0]}</span></div>`).join('')}</div>`;
}
function letterSheet(sheet) {
  const {i,letter} = sheet;
  const [hero, second, third, drawing, feminine] = notebookLetters[i];
  const name = letter.say === 'ل' ? 'لَام' : letter.say;
  const decoys = [['قَلَم','pencil'],['كِتَاب','book'],['سَمَكَة','fish'],['قِطّ','cat'],['شَمْس','sun']]
    .filter(([word]) => stripMarks(word)[0] !== stripMarks(hero)[0]);
  const others = Array.from({length:3},(_,k)=>decoys[(i+k)%decoys.length]);
  const positions = [[0,3,1,4,5,2],[4,0,3,1,2,5],[0,1,3,5,4,2],[3,4,1,0,5,2]];
  const choose = positions[i%positions.length].map(k=>[hero,second,third,...others.map(([word])=>word)][k]);
  const near = [9,2,3,1,5,6,7,8,7,10,9,12,11,14,13,16,15,18,17,20,19,20,24,25,1,23,9,2][i];
  const target = letter.ar;
  const bank = [letters[near].ar,target,letters[(i+8)%letters.length].ar];
  if (i % 3 === 0) bank.push(bank.shift());
  if (i % 3 === 1) bank.unshift(bank.pop());
  const model = `<div class="nb-model"><div><small>الْحَرْفُ</small><strong>${target}</strong></div><div><small>اسْمُ الْحَرْفِ</small><strong>${name}</strong></div><div><small>كَلِمَةٌ تَبْدَأُ بِهِ</small><strong>${nbPictureWord([hero,drawing])}</strong></div></div>`;
  return printPage('nb-letter',`حَرْفُ <bdi>${target}</bdi>`, 'تَدْرِيبَاتٌ عَلَى الْحَرْفِ', model +
    nbGrid(
      nbBlock(1,'صِلْ','صِلْ كُلَّ صُورَةٍ بِكَلِمَتِهَا.',nbMatch([[hero,drawing],...others.slice(0,2)])),
      nbBlock(2,'ضَعْ دَائِرَةً',`حَوِّطِ الْكَلِمَاتِ الَّتِي تَبْدَأُ بِحَرْفِ «${target}».`, `<div class="nb-circle">${choose.map(word=>`<span>${word}</span>`).join('')}</div>`)) +
    nbGrid(
      nbBlock(3,'أَكْمِلْ','اكْتُبِ الْحَرْفَ النَّاقِصَ فِي أَوَّلِ الْكَلِمَةِ.',`<div class="nb-fill">${[hero,second,third].map(word=>`<div>${nbLine}<span>${partial(word)}</span></div>`).join('')}</div>`),
      nbBlock(4,'رَتِّبْ','رَتِّبِ الْحُرُوفَ لِتَكْتُبَ اسْمَ الصُّورَةِ.',`<div class="nb-order">${doodle(drawing)}${nbAnswer(nbScramble(hero))}</div>${nbGuide}`)) +
    nbGrid(
      nbBlock(5,'اكْتُبْ','تَتَبَّعِ الْحَرْفَ وَاكْتُبْهُ مَرَّتَيْنِ، ثُمَّ اكْتُبِ الْكَلِمَةَ.',`<div class="nb-trace-letter"><span>${target}</span><span class="nb-trace">${target}</span>${nbGuide}${nbGuide}</div><div class="nb-copy-word"><span class="nb-trace">${hero}</span>${nbGuide}</div>`),
      nbBlock(6,'اقْرَأْ وَتَتَبَّعْ','اقْرَأِ الْجُمْلَةَ وَمُرَّ بِقَلَمِكَ فَوْقَهَا.',`<div class="nb-trace nb-trace-sentence">${feminine?'هٰذِهِ':'هٰذَا'} ${hero}.</div>${nbGuide}`)) +
    nbBlock(7,'اخْتِبَارٌ صَغِيرٌ','حَوِّطْ أَوَّلَ حَرْفٍ فِي اسْمِ الصُّورَةِ.', `<div class="nb-mini">${doodle(drawing)}${nbAnswer(bank)}<span>اكْتُبِ الْحَرْفَ: ${nbLine}</span></div>`), i+2,drawing);
}
const practiceKey = `<div class="nb-practice-key"><span></span><div><span>نَمُوذَجٌ</span><span>تَتَبَّعْ</span><span>اكْتُبْ</span><span>اكْتُبْ</span></div></div>`;
function nbPractice(item, cue='') {
  return `<div class="nb-practice"><span>${cue}</span><div><span>${item.ar}</span><span class="nb-trace">${item.ar}</span>${nbGuide}${nbGuide}</div></div>`;
}
function nbAlphabet() {
  return printPage('nb-alphabet',workbook[0].ar,'تَدْرِيبٌ عَلَى الْكِتَابَةِ',nbBlock(1,'تَتَبَّعْ ثُمَّ اكْتُبْ','ابْدَأْ مِنَ الْعَمُودِ الْأَيْمَنِ. تَتَبَّعْ كُلَّ حَرْفٍ، ثُمَّ اكْتُبْهُ مَرَّتَيْنِ.',nbGrid(...[letters.slice(0,14),letters.slice(14)].map((group,i) => `<div>${practiceKey}${group.map((item,j)=>nbPractice(item,nbNum(i*14+j+1))).join('')}</div>`))),1,'book');
}
const examNumbers = [2,8].map(i => categories.numeros.items[i]);
const examLetters = [0,18].map((target,i) => ({target,choices:i ? [17,18,20] : [7,9,0]}));
const nbExamChoices = [
  {picture:'dog', options:['قِطّ','كَلْب','أَرْنَب'], answer:'كَلْب'},
  {picture:'duck', options:['بَطَّة','بَقَرَة','سُلَحْفَاة'], answer:'بَطَّة'},
];
const nbExamFamily = [
  {prompt:'أُمُّ أُمِّي',options:['أُخْتِي','جَدَّتِي','أُمِّي'],answer:'جَدَّتِي'},
  {prompt:'أَبُو أَبِي',options:['جَدِّي','أَخِي','أَبِي'],answer:'جَدِّي'},
];
function nbExam(sheet, solutions=false) {
  const tested = (options,answer) => nbAnswer(solutions?[answer]:options);
  const testRows = (items, cue, answers) => `<div class="nb-test-rows">${items.map((item,i) => `<div>${nbNum(i+1)}<span>${cue(item)}</span>${answers(item)}</div>`).join('')}</div>`;
  const content = nbBlock(1,'الْحُرُوفُ', solutions ? '' : 'حَوِّطِ الْحَرْفَ الصَّحِيحَ.',testRows(examLetters, x=>letters[x.target].say, x=>tested(x.choices.map(i=>letters[i].ar),letters[x.target].ar))) +
    nbBlock(2,'الْأَعْدَادُ',solutions?'':'اقْرَأْ ثُمَّ اكْتُبِ الرَّقْمَ.',testRows(examNumbers,x=>x.ar,x=>solutions?nbAnswer([nbNum(x.number)]):nbGuide)) +
    nbBlock(3,'الْحَيَوَانَاتُ',solutions?'':'حَوِّطِ اسْمَ الصُّورَةِ.',testRows(nbExamChoices,x=>doodle(x.picture),x=>tested(x.options,x.answer))) +
    nbBlock(4,'الْعَائِلَةُ',solutions?'':'حَوِّطِ الْكَلِمَةَ الصَّحِيحَةَ.',testRows(nbExamFamily,x=>x.prompt,x=>tested(x.options,x.answer))) +
    `<div class="nb-score">${solutions ? 'لِكُلِّ إِجَابَةٍ صَحِيحَةٍ نُقْطَةٌ. الْمَجْمُوعُ' : `النَّتِيجَةُ: ${nbLine} مِنْ`} ${nbNum(8)}</div>`;
  return printPage('nb-test',sheet.ar,solutions?'لِلتَّصْحِيحِ':'حَاوِلْ أَنْ تُجِيبَ بِمُفْرَدِكَ',content,solutions?35:34,sheet.icon);
}
function nbTopic(sheet, index) {
  const {id,ar,icon:picture} = sheet;
  const isNum = id==='numeros', isColor = id==='colores', isFamily = id==='familia';
  const items = isNum ? categories.numeros.items.slice(0,10) : sheet.words.map(name=>sheetWord(id,name));
  const cue = (item,i) => isNum ? nbNum(item.number) : isFamily ? nbNum(i+1) : isColor ? `<span class="nb-color" aria-hidden="true"></span>` : doodle(item.visual);
  const first = nbBlock(1,isColor?'اكْتُبْ وَلَوِّنْ':'تَتَبَّعْ ثُمَّ اكْتُبْ',isColor?'تَتَبَّعِ الْكَلِمَةَ وَاكْتُبْهَا. لَوِّنِ الدَّائِرَةَ بِاللَّوْنِ الْمَطْلُوبِ.':'تَتَبَّعِ الْكَلِمَةَ، ثُمَّ اكْتُبْهَا مَرَّتَيْنِ.',`${practiceKey}${items.map((item,i)=>nbPractice(item,cue(item,i))).join('')}`);
  const extra = isNum ? nbBlock(2,'اقْرَأْ وَاكْتُبْ','اكْتُبِ الرَّقْمَ الَّذِي تُشِيرُ إِلَيْهِ كُلُّ كَلِمَةٍ.', `<div class="nb-extra">${[items[6],items[2],items[9]].map(x=>`<div>${x.ar}${nbGuide}</div>`).join('')}</div>`) :
    isColor ? nbBlock(2,'لَوِّنْ','لَوِّنْ كُلَّ شَكْلٍ بِاللَّوْنِ الْمَكْتُوبِ تَحْتَهُ.',`<div class="nb-extra nb-color-activity">${[['star',items[3]],['apple',items[0]],['fish',items[1]]].map(([visual,x])=>`<div>${doodle(visual)}${x.ar}</div>`).join('')}</div>`) :
    isFamily ? nbBlock(2,'حَوِّطِ الْكَلِمَةَ الصَّحِيحَةَ','اقْرَأْ كُلَّ عِبَارَةٍ وَاخْتَرِ الْجَوَابَ.',`<div class="nb-extra">${[['أُمُّ أَبِي','جَدَّتِي','أُخْتِي'],['أَبُو أُمِّي','أَخِي','جَدِّي']].map(([clue,...options])=>`<div>${clue}${nbAnswer(options)}</div>`).join('')}</div>`) :
    nbBlock(2,'صِلْ','صِلْ كُلَّ حَيَوَانٍ بِاسْمِهِ.',nbMatch([items[3],items[4],items[5]].map(x=>[x.ar,x.visual])));
  return printPage(`nb-topic nb-topic-${id}`,ar,isNum?`مِنْ ${nbNum(1)} إِلَى ${nbNum(10)}`:'تَدْرِيبٌ عَلَى الْكَلِمَاتِ',first+extra,index+29,picture);
}
function getSheetPages(id) {
  const letter = printLetters.find(item => item.id === id);
  if (letter) return letterSheet(letter);
  const index = workbook.findIndex(item => item.id === id);
  if (index < 0) return '';
  if (id==='letras') return nbAlphabet();
  if (id==='prueba'||id==='soluciones') return nbExam(workbook[index],id==='soluciones');
  return nbTopic(workbook[index],index);
}

function navigate(initial=false) {
  const hash = location.hash.slice(1);
  const next = routes.includes(hash) ? hash : 'letras';
  if (next === route) return;
  clearSound();
  route = next;
  document.querySelectorAll('[data-route]').forEach(a => {
    if (a.dataset.route === route) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  draw();
  if (!initial) window.scrollTo(0,0);
}
window.addEventListener('hashchange',() => navigate());
screen.addEventListener('click',async event => {
  const b = event.target.closest('button');
  if (!b) return;
  if (route === 'practicar') return handlePractice(b);
  const data = b.dataset;
  if (data.audio !== undefined) {
    const item = route === 'letras' ? letters[data.audio] : route === 'palabras' ? categories[category].items[data.audio] : game.questions[game.turn]?.item;
    speak(item,b);
  } else if (data.category && data.category !== category) {
    clearSound();
    category = data.category;
    renderWords();
    screen.querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
  } else if (data.mode && data.mode !== game.mode) {
    clearSound();
    newGame(data.mode);
    renderGame();
    screen.querySelector(`[data-mode="${game.mode}"]`)?.focus({preventScroll:true});
  } else if (data.level && Number(data.level) !== level) {
    clearSound();
    level = Number(data.level);
    newGame(game.mode);
    renderGame();
    screen.querySelector(`[data-level="${level}"]`)?.focus({preventScroll:true});
  } else if (data.hint !== undefined) {
    game.hint = !game.hint;
    const hint = screen.querySelector('.dictation-hint');
    hint.hidden = !game.hint;
    hint.textContent = game.hint ? game.questions[game.turn].item.es : '';
    b.setAttribute('aria-expanded',String(game.hint));
    if (game.hint) game.attempted = true;
  } else if (data.tile !== undefined) {
    const index = Number(data.tile);
    const {chars} = game.questions[game.turn];
    if (game.right || game.picked.includes(index) || game.picked.length === chars.length) return;
    game.picked.push(index);
    game.spellFeedback = '';
    updateSpelling(game.picked.length === chars.length ? '[data-check]' : `[data-tile]:not([aria-disabled="true"])`);
  } else if (data.undo !== undefined) {
    if (game.right || !game.picked.length) return;
    const index = game.picked.pop();
    game.spellFeedback = '';
    updateSpelling(`[data-tile="${index}"]`);
  } else if (data.check !== undefined) {
    const {item,chars,tiles} = game.questions[game.turn];
    if (game.right || game.picked.length !== chars.length) return;
    if (game.picked.map(i => tiles[i]).join('') === chars.join('')) {
      if (!game.attempted) game.firstTry++;
      game.right = true;
      updateSpelling('[data-next]');
      speak(item,screen.querySelector('[data-next]'),{quiet:true});
    } else {
      game.attempted = true;
      game.spellFeedback = '¡Casi! Prueba otro orden.';
      game.picked = [];
      updateSpelling('[data-tile]');
    }
  } else if (data.pair !== undefined) {
    choosePair(b);
  } else if (data.answer !== undefined) {
    const index = Number(data.answer);
    if (game.right || game.wrong.has(index)) return;
    const q = game.questions[game.turn];
    if (q.options[index] === q.item) {
      if (!game.wrong.size && !game.attempted) game.firstTry++;
      game.right = true;
      if (['numeros','colores','animales'].includes(game.mode)) speak(q.item,b,{quiet:true});
    } else {
      game.wrong.add(index);
    }
    refreshAnswer();
  } else if (data.next !== undefined || data.restart !== undefined) {
    clearSound();
    if (data.restart !== undefined) newGame(game.mode);
    else if (game.right) {
      game.turn++;
      game.right = false;
      game.wrong = new Set();
      game.picked = [];
      game.attempted = false;
      game.hint = false;
      game.spellFeedback = '';
    }
    renderGame();
    screen.querySelector('#game-focus')?.focus({preventScroll:true});
  }
});

let installEvent;
const installHelp = document.getElementById('install-help');
if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) document.body.classList.add('standalone');
window.addEventListener('beforeinstallprompt',event => {event.preventDefault(); installEvent = event;});
window.addEventListener('appinstalled',() => {installEvent = null; document.body.classList.add('standalone');});
document.getElementById('install').addEventListener('click',async () => {
  if (!installEvent) return installHelp.showModal();
  const pending = installEvent;
  installEvent = null;
  try { await pending.prompt(); } catch { installHelp.showModal(); }
});
// Warm the Web Speech voice list; it may populate asynchronously after page load.
window.speechSynthesis?.getVoices();
if ('serviceWorker' in navigator) window.addEventListener('load',() => {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
});
navigate(true);
