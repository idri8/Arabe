// The worksheet screen stays mounted behind the viewer. The distributed WebP images
// are generated from the same PDFs offered by the download button.
const pageIndex = {"fichas/animales.pdf":[0,1],"fichas/colores.pdf":[1,1],"fichas/familia.pdf":[2,1],"fichas/letra-1.pdf":[3,2],"fichas/letra-10.pdf":[5,2],"fichas/letra-11.pdf":[7,2],"fichas/letra-12.pdf":[9,2],"fichas/letra-13.pdf":[11,2],"fichas/letra-14.pdf":[13,2],"fichas/letra-15.pdf":[15,2],"fichas/letra-16.pdf":[17,2],"fichas/letra-17.pdf":[19,2],"fichas/letra-18.pdf":[21,2],"fichas/letra-19.pdf":[23,2],"fichas/letra-2.pdf":[25,2],"fichas/letra-20.pdf":[27,2],"fichas/letra-21.pdf":[29,2],"fichas/letra-22.pdf":[31,2],"fichas/letra-23.pdf":[33,2],"fichas/letra-24.pdf":[35,2],"fichas/letra-25.pdf":[37,2],"fichas/letra-26.pdf":[39,2],"fichas/letra-27.pdf":[41,2],"fichas/letra-28.pdf":[43,2],"fichas/letra-3.pdf":[45,2],"fichas/letra-4.pdf":[47,2],"fichas/letra-5.pdf":[49,2],"fichas/letra-6.pdf":[51,2],"fichas/letra-7.pdf":[53,2],"fichas/letra-8.pdf":[55,2],"fichas/letra-9.pdf":[57,2],"fichas/letras.pdf":[59,1],"fichas/numeros.pdf":[60,1],"fichas/prueba.pdf":[61,1],"fichas/soluciones.pdf":[62,1],"fichas-arabe-a4.pdf":[63,63]};
const packStarts = [0,19,36,53,72,90,107];

const rtl = document.documentElement.lang === 'ar';
const ui = rtl ? {
  back:'رجوع', title:'عرض PDF', download:'حفظ PDF', ready:'مشاركة أو حفظ PDF', preparing:'جارٍ تجهيز الملف…', saveFailed:'تعذّر حفظ الملف. لا تزال الورقة مفتوحة هنا.', previous:'السابق', next:'التالي',
  loading:'جارٍ تحميل الصفحة…', failed:'تعذّر عرض الصفحة. يمكنك تنزيل ملف PDF أو الرجوع.',
  page:(n,total) => `${n} / ${total}`,
} : {
  back:'Volver', title:'Vista del PDF', download:'Guardar PDF', ready:'Compartir o guardar PDF', preparing:'Preparando el archivo…', saveFailed:'No se pudo guardar el archivo. Puedes seguir viendo la ficha aquí.', previous:'Anterior', next:'Siguiente',
  loading:'Cargando página…', failed:'No se pudo mostrar la página. Puedes guardar el PDF o volver.',
  page:(n,total) => `${n} / ${total}`,
};
const dialog = document.createElement('dialog');
dialog.className = 'pdf-sheet';
dialog.setAttribute('aria-label', ui.title);
dialog.innerHTML = `
  <div class="pdf-sheet-frame">
    <header class="pdf-sheet-bar">
      <button type="button" class="pdf-sheet-back" autofocus><span aria-hidden="true">${rtl ? '→' : '←'}</span> ${ui.back}</button>
      <button type="button" class="pdf-sheet-download">${ui.download}</button>
    </header>
    <p class="pdf-sheet-save-status" role="status" hidden></p>
    <div class="pdf-sheet-paper">
      <p role="status"></p>
    </div>
    <nav class="pdf-sheet-pagination" aria-label="${ui.title}" hidden>
      <button type="button" class="pdf-sheet-prev">${ui.previous}</button>
      <output dir="ltr" aria-live="polite"></output>
      <button type="button" class="pdf-sheet-next">${ui.next}</button>
    </nav>
  </div>`;
const style = document.createElement('style');
style.textContent = `
  html.pdf-sheet-open{overflow:hidden;overscroll-behavior:none}
  .pdf-sheet{position:fixed;inset:0;width:100%;max-width:none;height:100%;max-height:none;margin:0;padding:0;border:0;box-sizing:border-box;overflow:hidden;background:#f2efe8;color:#20262b;font:inherit}
  .pdf-sheet:not([open]),.pdf-sheet [hidden]{display:none!important}
  .pdf-sheet-frame{height:100%;display:flex;flex-direction:column}
  .pdf-sheet-bar,.pdf-sheet-pagination{position:static;display:flex;align-items:center;justify-content:space-between;gap:.55rem;background:#fff;padding:.55rem max(.7rem,env(safe-area-inset-right)) .55rem max(.7rem,env(safe-area-inset-left));margin:0;border:0;z-index:auto}
  .pdf-sheet-bar{padding-top:calc(.55rem + env(safe-area-inset-top));border-bottom:1px solid #dedbd2}
  .pdf-sheet-pagination{padding-bottom:calc(.55rem + env(safe-area-inset-bottom));border-top:1px solid #dedbd2}
  .pdf-sheet button,.pdf-sheet-download{display:inline-flex;align-items:center;justify-content:center;gap:.45em;min-height:44px;padding:.4em .8em;box-sizing:border-box;border:1px solid #b9c6bf;border-radius:.65em;background:#fff;color:#164d42;font:inherit;font-size:.95rem;font-weight:700;line-height:1.2;text-decoration:none;text-align:center;white-space:normal;cursor:pointer}
  .pdf-sheet .pdf-sheet-back{background:#164d42;color:#fff;border-color:#164d42}
  .pdf-sheet-back span{font-size:1.45em;line-height:1}
  .pdf-sheet button:disabled{opacity:.43;cursor:default}
  .pdf-sheet-paper{min-height:0;flex:1;overflow:auto;overscroll-behavior:contain;padding:.45rem max(.45rem,env(safe-area-inset-right)) .45rem max(.45rem,env(safe-area-inset-left));text-align:center}
  .pdf-sheet-paper img{display:block;width:100%;max-width:760px;height:auto;margin:0 auto;background:#fff;box-shadow:0 2px 10px #20262b29}
  .pdf-sheet-paper p{padding:1rem}
  .pdf-sheet-save-status{margin:0;padding:.3rem .7rem;text-align:center;background:#fff}
  .pdf-sheet-pagination output{white-space:nowrap;font-variant-numeric:tabular-nums}
  @media print{.pdf-sheet-bar,.pdf-sheet-pagination{display:none!important}}
`;
const find = selector => dialog.querySelector(selector);
const back = find('.pdf-sheet-back');
const download = find('.pdf-sheet-download');
const paper = find('.pdf-sheet-paper');
const status = paper.querySelector('[role=status]');
const saveStatus = find('.pdf-sheet-save-status');
const pager = find('.pdf-sheet-pagination');
const previous = find('.pdf-sheet-prev');
const next = find('.pdf-sheet-next');
const counter = find('output');
let state;

function dismiss() {
  if (!state) return;
  const closing = state;
  state = undefined;
  dialog.close();
  document.documentElement.classList.remove('pdf-sheet-open');
  paper.querySelector('img')?.remove();
  download.disabled = false;
  download.textContent = ui.download;
  saveStatus.hidden = true;
  closing.source.focus({preventScroll:true});
  window.scrollTo({left:closing.x, top:closing.y, behavior:'instant'});
}

async function showPage(current, number) {
  const revision = ++current.revision;
  current.page = number;
  const stillCurrent = () => state === current && current.revision === revision;
  const total = current.meta[1];
  pager.hidden = total < 2;
  previous.disabled = number <= 1;
  next.disabled = number >= total;
  counter.value = ui.page(number,total);
  paper.querySelector('img')?.remove();
  status.textContent = ui.loading;
  status.hidden = false;
  try {
    const absolute = current.meta[0] + number - 1;
    let pack = packStarts.length - 1;
    while (packStarts[pack] > absolute) pack--;
    if (!current.pack || current.pack.number !== pack) {
      const loaded = fetch(new URL(`./fichas-img-v2-${pack}.json`,root)).then(response => {
        if (!response.ok) throw new Error(`Worksheet preview unavailable (${response.status})`);
        return response.json();
      });
      const stored = {number:pack, loaded};
      current.pack = stored;
      loaded.catch(() => { if (current.pack === stored) current.pack = undefined; });
    }
    const pages = await current.pack.loaded;
    if (!stillCurrent()) return;
    const webp = pages[absolute - packStarts[pack]];
    if (typeof webp !== 'string' || !webp) throw new Error('Worksheet preview missing');
    const image = new Image();
    image.alt = `${ui.title} ${ui.page(number,total)}`;
    await new Promise((resolve,reject) => {
      image.onload = resolve;
      image.onerror = reject;
      image.src = `data:image/webp;base64,${webp}`;
    });
    if (!stillCurrent()) return;
    status.hidden = true;
    paper.append(image);
    paper.scrollTop = 0;
  } catch (error) {
    if (stillCurrent()) {
      status.textContent = ui.failed;
      console.warn('Worksheet page could not be rendered',error);
    }
  }
}

function open(source, url, meta) {
  const requestedPage = Number(new URLSearchParams(url.hash.slice(1)).get('page')) || 1;
  url.hash = '';
  const current = {source,meta,url:url.href,x:window.scrollX,y:window.scrollY,revision:0};
  state = current;
  if (!dialog.isConnected) { document.head.append(style); document.body.append(dialog); }
  status.textContent = ui.loading;
  status.hidden = false;
  pager.hidden = true;
  document.documentElement.classList.add('pdf-sheet-open');
  dialog.showModal();
  back.focus({preventScroll:true});
  void showPage(current,Math.max(1,Math.min(meta[1],Math.trunc(requestedPage))));
}

// The save action must not navigate the worksheet reader. Where supported,
// passing a File to the system share sheet also offers the Files app on iOS.
function setSaveStatus(text) {
  saveStatus.textContent = text;
  saveStatus.hidden = !text;
}

async function savePdf() {
  const current = state;
  if (!current || download.disabled) return;
  setSaveStatus('');
  try {
    if (!current.file) {
      download.disabled = true;
      setSaveStatus(ui.preparing);
      const response = await fetch(current.url);
      if (!response.ok) throw new Error(`PDF unavailable (${response.status})`);
      const bytes = await response.arrayBuffer();
      if (state !== current) return;
      const filename = current.source.getAttribute('download') ||
        decodeURIComponent(new URL(current.url).pathname.split('/').pop());
      current.file = new File([bytes],filename,{type:'application/pdf'});
      download.textContent = ui.ready;
      setSaveStatus('');
      // If fetching outlasted the click, the next tap restores user activation.
      if (!navigator.userActivation || !navigator.userActivation.isActive) return;
    }
    download.disabled = true;
    const files = [current.file];
    if (typeof navigator.share === 'function' && typeof navigator.canShare === 'function' && navigator.canShare({files})) {
      await navigator.share({files});
    } else {
      // Use bytes with a generic MIME type, not a navigation to the PDF URL.
      const anchor = document.createElement('a');
      if (!('download' in anchor)) throw new Error('Saving files not supported');
      const blobUrl = URL.createObjectURL(new Blob(files,{type:'application/octet-stream'}));
      anchor.href = blobUrl;
      anchor.download = current.file.name;
      anchor.target = '_blank';
      anchor.rel = 'noopener';
      anchor.hidden = true;
      dialog.append(anchor);
      anchor.click();
      anchor.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl),60_000);
    }
  } catch (error) {
    if (state === current && error.name !== 'AbortError') {
      setSaveStatus(ui.saveFailed);
      console.warn('Worksheet PDF could not be saved',error);
    }
  } finally {
    if (state === current) download.disabled = false;
  }
}

download.addEventListener('click', () => { void savePdf(); });
back.addEventListener('click',dismiss);
dialog.addEventListener('cancel',event => { event.preventDefault(); dismiss(); });
previous.addEventListener('click',() => { if (state?.page > 1) void showPage(state,state.page - 1); });
next.addEventListener('click',() => { if (state && state.page < state.meta[1]) void showPage(state,state.page + 1); });
const root = new URL('./',import.meta.url);
document.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || state) return;
  const source = event.target.closest?.('a[href]');
  if (!source || (source.hasAttribute('download') && !source.hasAttribute('data-pdf-viewer'))) return;
  const url = new URL(source.href);
  if (url.origin !== root.origin || !url.pathname.startsWith(root.pathname) || !url.pathname.endsWith('.pdf')) return;
  const meta = pageIndex[url.pathname.slice(root.pathname.length)];
  if (!meta || typeof dialog.showModal !== 'function') return;
  event.preventDefault();
  open(source,url,meta);
});
