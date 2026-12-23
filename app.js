'use strict';

// List forms for listening in isolation. The Latin spellings are just a reading aid.
const letters = [
  ['ا','Alif','أَلِف'], ['ب','Ba','بَاء'], ['ت','Ta','تَاء'], ['ث','Tha','ثَاء'],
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
const routes = ['letras','palabras','jugar'];
const allWords = Object.values(categories).flatMap(c => c.items);
const gameModes = {
  letras: {label:'Letras', icon:'book', prompt:'¿Cómo se llama esta letra?'},
  palabras: {label:'Palabras', icon:'cards', prompt:'¿Qué significa esta palabra?'},
  numeros: {label:'Números', icon:'numbers', prompt:'¿Cómo se dice este número?'},
  colores: {label:'Colores', icon:'palette', prompt:'¿Cómo se dice este color?'},
  parejas: {label:'Parejas', icon:'star', prompt:'Une cada palabra con su pareja.'},
};
let route = '';
let category = 'numeros';
let speechId = 0;
let audioTimer;
let currentSpeech;
let game;
// Portable line drawings for the new animal cards; no emoji font is required.
const animalIcons = {
  horse:'<path d="M6 20c.5-2.5 2-4.5 3-6l-3 1-3-2 5-5 2-5 2 2 3-2 1 3c3 2 4 5 4 9v5H6Z"/><path d="M12 9h.01m3-3c1 3 1 6 4 9"/>',
  cow:'<path d="M7 8C3 8 2 6 2 4c3 0 4 1 5 3m10 1c4 0 5-2 5-4-3 0-4 1-5 3M7 10 3 9c-1 3 2 4 4 4m10-3 4-1c1 3-2 4-4 4m-10 3v-5a5 5 0 0 1 10 0v5"/><rect x="6" y="15" width="12" height="5" rx="2.5"/><path d="M9 12h.01m6 0h.01m-5 5.5h.01m4 0h.01"/>',
  monkey:'<path d="M5.5 13a3 3 0 1 1 0-5m13 5a3 3 0 1 0 0-5"/><path d="M12 4c4 0 7 3 7 8.5a7 7 0 0 1-14 0C5 7 8 4 12 4Z"/><path d="M8 14c0-1 1-1.5 2-1.5h4c1 0 2 .5 2 1.5 0 1.5-1.5 3-4 3S8 15.5 8 14Zm1.5-4h.01m5 0h.01"/>',
  sheep:'<path d="M4 15c-2-1-2-4 0-5-.5-2 2-4 4-3 1-2 4-2 5 0 2.5-1 5 .5 5 3 2 1 2 4 0 5-1 2-3 2-4 1-2 2-4 2-6 0-2 1-3 .5-4-1Zm2 2v3m9-3v3"/><path d="M17 10c1-3 5-2 5 1v2c0 2-3 3-4 1m2-3h.01"/>',
  duck:'<path d="M3 12c.5 5 4.5 7 9 7 5 0 8-2 8-6 0-2-1-3-3-3l4-.5 1-2-4-.5a3 3 0 0 0-6 1.5V12c-2 1-6 1-9 0Z"/><path d="M8 15c2 2 5 2 7 0M16 7.5h.01"/>',
  turtle:'<path d="M4 15a7 7 0 0 1 14 0H4Zm14 0c0-2.5 2-4 3-3 .8 1.5.1 3-1.5 3H18ZM4 14l-2-1m5 2-1 3m9-3 1 3M8 15l1-3h4l1 3m-3-7v4"/>',
  bird:'<path d="M4 11c1 5 4 7 8 7s7-3 7-7l3-2-3-1a3 3 0 0 0-6 1v2l-9-3v3Z"/><path d="M7 11c1 3 2 4 5 4m4-6h.01m-6 9-1 2m4-2 1 2"/>',
  hen:'<path d="M3 10c0 5 3 8 8 8 4 0 7-2.5 7-7l4-2-4-1a3 3 0 0 0-6 1v3C8 14 6 12 3 10Z"/><path d="M13 6c-1-2 1-3 2-1 0-2 3-2 3 0l-1 2m-7 11-1 3m4-3 1 3m-7-8c1 2 3 3 5 2m3-6h.01"/>',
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

function newGame(mode) {
  if (mode === 'parejas') {
    const words = shuffle(allWords).slice(0,4);
    game = {mode, ar:shuffle(words), es:shuffle(words), selected:null, matched:new Set(), feedback:''};
    return;
  }
  const pool = mode === 'letras' ? letters : categories[mode]?.items ?? allWords;
  game = {mode, questions:shuffle(pool).slice(0,5).map(item => {
    const similar = mode === 'letras' ? pool : categories[item.key].items;
    return {item, options:shuffle([item,...shuffle(similar.filter(p => p !== item)).slice(0,2)])};
  }), turn:0, wrong:new Set(), right:false, firstTry:0};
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
  const arabicAnswers = mode === 'numeros' || mode === 'colores';
  const prompt = mode === 'numeros' ? `<bdi class="quiz-number" dir="ltr">${item.number}</bdi>` : mode === 'colores' ? `<span class="quiz-color" role="img" aria-label="${item.es}" style="--swatch:${item.visual}"></span>` : `${arText(item.ar)}<button type="button" class="hear" data-audio="0">${icon('sound')} Escuchar</button>`;
  return `${renderProgress(total,turn)}
    <span class="question-count" id="game-focus" tabindex="-1">RETO ${turn + 1} DE ${total}</span>
    <div class="prompt ${arabicAnswers ? 'visual-prompt' : ''}">${prompt}</div>
    <div class="answers ${arabicAnswers ? 'arabic-answers' : ''}" ${arabicAnswers ? 'dir="rtl"' : ''} role="group" aria-label="Respuestas">${options.map((opt,i) => `<button type="button" class="answer" data-answer="${i}">${arabicAnswers ? arText(opt.ar) : opt.es}</button>`).join('')}</div>
    <p class="feedback" role="status"></p><button class="next" data-next hidden type="button">${turn === total - 1 ? 'Ver resultado' : 'Siguiente'} ${icon('arrow')}</button>`;
}
function renderGame() {
  if (!game) newGame('letras');
  const {mode} = game;
  const count = mode === 'parejas' ? `${game.ar.length} parejas` : `${game.questions.length} retos`;
  screen.innerHTML = `<div class="section-head"><div><h2>¡A jugar!</h2><p>${gameModes[mode].prompt}</p></div><span class="count">${count}</span></div>
    <div class="game-modes" role="group" aria-label="Tipo de juego">${Object.entries(gameModes).map(([key,item]) => `<button type="button" class="chip" data-mode="${key}" aria-pressed="${mode === key}">${icon(item.icon)}${item.label}</button>`).join('')}</div>
    <div class="game">${mode === 'parejas' ? renderPairs() : renderQuiz()}</div>`;
  if (mode !== 'parejas' && game.turn < game.questions.length && (game.right || game.wrong.size)) refreshAnswer();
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
  ({letras:renderLetters,palabras:renderWords,jugar:renderGame})[route]();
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
screen.addEventListener('click',event => {
  const b = event.target.closest('button');
  if (!b) return;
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
    screen.querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
  } else if (data.pair !== undefined) {
    choosePair(b);
  } else if (data.answer !== undefined) {
    const index = Number(data.answer);
    if (game.right || game.wrong.has(index)) return;
    const q = game.questions[game.turn];
    if (q.options[index] === q.item) {
      if (!game.wrong.size) game.firstTry++;
      game.right = true;
      if (game.mode === 'numeros' || game.mode === 'colores') speak(q.item,b,{quiet:true});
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
