'use strict';

// List forms for listening in isolation. The Latin spellings are just a reading aid.
const letters = [
  ['ا','Alif','أَلِف'], ['ب','Ba','بَاء'], ['ت','Ta','تَاء'], ['ث','Tha','ثَاء'],
  ['ج','Yim','جِيم'], ['ح','Ḥa','حَاء'], ['خ','Ja','خَاء'], ['د','Dal','دَال'],
  ['ذ','Dhal','ذَال'], ['ر','Ra','رَاء'], ['ز','Zay','زَاي'], ['س','Sin','سِين'],
  ['ش','Shin','شِين'], ['ص','Ṣad','صَاد'], ['ض','Ḍad','ضَاد'], ['ط','Ṭa','طَاء'],
  ['ظ','Ẓa','ظَاء'], ['ع','Ain','عَيْن'], ['غ','Gain','غَيْن'], ['ف','Fa','فَاء'],
  ['ق','Qaf','قَاف'], ['ك','Kaf','كَاف'], ['ل','Lam','ل'], ['م','Mim','مِيم'],
  ['ن','Nun','نُون'], ['هـ','Ha','هَاء'], ['و','Waw','وَاو'], ['ي','Ya','يَاء'],
].map(([ar, es, say]) => ({ar, es, say: say.replace(/[\u064B-\u065F\u0670]/g, '')}));

const categories = {
  numeros: {label:'Números', icon:'numbers', items:[
    ['وَاحِد','Uno','1','1'], ['اِثْنَان','Dos','2','2'], ['ثَلَاثَة','Tres','3','3'],
    ['أَرْبَعَة','Cuatro','4','4'], ['خَمْسَة','Cinco','5','5'], ['سِتَّة','Seis','6','6'],
    ['سَبْعَة','Siete','7','7'], ['ثَمَانِيَة','Ocho','8','8'], ['تِسْعَة','Nueve','9','9'],
    ['عَشَرَة','Diez','10','10'],
  ]},
  colores: {label:'Colores', icon:'palette', items:[
    ['أَحْمَر','Rojo','#e66467'], ['أَزْرَق','Azul','#549ae4'], ['أَخْضَر','Verde','#72b47a'],
    ['أَصْفَر','Amarillo','#ffd36b'], ['أَبْيَض','Blanco','#fff'], ['أَسْوَد','Negro','#283038'],
  ]},
  animales: {label:'Animales', icon:'paw', items:[
    ['قِطّ','Gato','cat'], ['كَلْب','Perro','dog'], ['أَسَد','León','lion'],
    ['فِيل','Elefante','elephant'], ['أَرْنَب','Conejo','rabbit'], ['سَمَكَة','Pez','fish'],
  ]},
  familia: {label:'Familia', icon:'house', items:[
    ['أُمّ','Madre','person'], ['أَب','Padre','person'], ['أُخْت','Hermana','person'],
    ['أَخ','Hermano','person'], ['جَدَّة','Abuela','person'], ['جَدّ','Abuelo','person'],
  ]},
};

for (const [key, cat] of Object.entries(categories)) {
  cat.items = cat.items.map(([ar, es, visual, number]) => ({ar, es, visual, number, say:ar, key}));
}

const screen = document.getElementById('screen');
const soundStatus = document.getElementById('sound-status');
const routes = ['letras','palabras','jugar'];
const allWords = Object.values(categories).flatMap(c => c.items);
let route = '';
let category = 'numeros';
let speechId = 0;
let audioTimer;
let currentSpeech;
let game;
const icon = id => `<svg class="ico" aria-hidden="true"><use href="#${id}"/></svg>`;
const arText = (text, klass='') => `<span class="ar ${klass}" lang="ar" dir="rtl">${text}</span>`;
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
function speak(item, button) {
  if (!item) return;
  clearSound();
  const synth = window.speechSynthesis;
  const id = speechId;
  const voices = synth?.getVoices().filter(voice => /^ar(?:[-_]|$)/i.test(voice.lang)) ?? [];
  // A local voice can also work offline; prefer one when several Arabic voices are available.
  const voice = [...voices].sort((a,b) => Number(b.lang.toLowerCase() === 'ar-sa') - Number(a.lang.toLowerCase() === 'ar-sa') || Number(b.localService) - Number(a.localService))[0];
  if (!voice || typeof window.SpeechSynthesisUtterance !== 'function') {
    soundMessage(`El navegador no tiene una voz en árabe disponible. Puedes seguir practicando sin audio.`);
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
    soundMessage(`El audio no se pudo reproducir. Puedes seguir practicando sin audio.`);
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
  screen.innerHTML = `<div class="section-head"><div><h2>El alfabeto</h2><p>Toca una letra para oír su nombre.</p></div><span class="count">28 letras</span></div>
    <div class="grid" dir="rtl">${letters.map((item,i) => `<button type="button" class="tile" data-audio="${i}" aria-label="Escuchar ${item.es}">${arText(item.ar,'glyph')}<span class="sound-icon" aria-hidden="true">${icon('sound')}</span><span class="word-label">${item.es}</span></button>`).join('')}</div>`;
}
function renderWords() {
  const cat = categories[category];
  screen.innerHTML = `<div class="section-head"><div><h2>Mis primeras palabras</h2><p>Elige un tema y toca una palabra.</p></div></div>
    <div class="categories" role="group" aria-label="Temas">${Object.entries(categories).map(([key, info]) => `<button type="button" class="chip" data-category="${key}" aria-pressed="${category === key}"><i aria-hidden="true">${icon(info.icon)}</i>${info.label}</button>`).join('')}</div>
    <div class="grid word-grid" aria-label="${cat.label}">${cat.items.map((word,i) => `<button type="button" class="tile word-tile" data-audio="${i}" aria-label="Escuchar ${word.es}">
      <span class="sound-icon" aria-hidden="true">${icon('sound')}</span>${word.key === 'colores' ? `<span class="visual color" aria-hidden="true" style="--swatch:${word.visual}"></span>` : `<span class="visual ${word.number ? 'ar' : ''}" aria-hidden="true"${word.number ? ' dir="rtl" lang="ar"' : ''}>${word.number ? word.visual : icon(word.visual)}</span>`}
      ${arText(word.ar)}<span class="word-label">${word.es}${word.number ? `<small aria-hidden="true">${word.number}</small>` : ''}</span></button>`).join('')}</div>`;
}

function newGame(mode) {
  const pool = mode === 'letras' ? letters : allWords;
  game = {mode, questions:shuffle(pool).slice(0,5).map(item => {
    const similar = mode === 'letras' ? pool : categories[item.key].items;
    return {item, options:shuffle([item,...shuffle(similar.filter(p => p !== item)).slice(0,2)])};
  }), turn:0, wrong:new Set(), right:false, firstTry:0};
}
function renderGame() {
  if (!game) newGame('letras');
  const {mode,questions,turn} = game;
  const done = turn >= questions.length;
  const current = questions[turn];
  const prompt = mode === 'letras' ? '¿Cómo se llama esta letra?' : '¿Qué significa esta palabra?';
  screen.innerHTML = `<div class="section-head"><div><h2>¡A jugar!</h2><p>${prompt}</p></div><span class="count">5 retos</span></div>
    <div class="game-modes" role="group" aria-label="Tipo de juego"><button type="button" class="chip" data-mode="letras" aria-pressed="${mode === 'letras'}">${icon('book')}Letras</button><button type="button" class="chip" data-mode="palabras" aria-pressed="${mode === 'palabras'}">${icon('cards')}Palabras</button></div>
    <div class="game">
      <div class="progress" aria-hidden="true">${questions.map((_,i) => `<i ${i < turn ? 'data-past' : i === turn ? 'data-now' : ''}></i>`).join('')}</div>
      ${done ? `<div class="summary"><div class="big-star" aria-hidden="true">★</div><h3 id="game-focus" tabindex="-1">¡Ronda completada!</h3><p>Has encontrado las 5 respuestas. ${game.firstTry === 5 ? '¡Todas a la primera!' : (game.firstTry === 1 ? '1 a la primera.' : `${game.firstTry} a la primera.`)}</p></div><button class="next" data-restart type="button">Jugar otra vez ${icon('arrow')}</button>` : `
        <span class="question-count" id="game-focus" tabindex="-1">RETO ${turn + 1} DE ${questions.length}</span>
        <div class="prompt">${arText(current.item.ar)}<button type="button" class="hear" data-audio="0">${icon('sound')} Escuchar</button></div>
        <div class="answers" role="group" aria-label="Respuestas">${current.options.map((opt,i) => `<button type="button" class="answer" data-answer="${i}">${opt.es}</button>`).join('')}</div>
        <p class="feedback" role="status"></p><button class="next" data-next hidden type="button">${turn === questions.length - 1 ? 'Ver resultado' : 'Siguiente'} ${icon('arrow')}</button>`}
    </div>`;
  if (!done && (game.right || game.wrong.size)) refreshAnswer();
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
  } else if (data.answer !== undefined) {
    const index = Number(data.answer);
    if (game.right || game.wrong.has(index)) return;
    const q = game.questions[game.turn];
    if (q.options[index] === q.item) {
      if (!game.wrong.size) game.firstTry++;
      game.right = true;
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
