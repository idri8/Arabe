// In-app worksheet reader. The worksheet screen stays mounted behind the viewer.
const rtl = document.documentElement.lang === 'ar';
const ui = rtl ? {
  back:'رجوع', title:'عرض PDF', download:'تنزيل PDF', previous:'السابق', next:'التالي',
  loading:'جارٍ تحميل الصفحة…', failed:'تعذّر عرض الصفحة. يمكنك تنزيل ملف PDF أو الرجوع.',
  page:(n,total) => `${n} / ${total}`,
} : {
  back:'Volver', title:'Vista del PDF', download:'Descargar PDF', previous:'Anterior', next:'Siguiente',
  loading:'Cargando página…', failed:'No se pudo mostrar la página. Puedes descargar el PDF o volver.',
  page:(n,total) => `${n} / ${total}`,
};
const dialog = document.createElement('dialog');
dialog.className = 'pdf-sheet';
dialog.setAttribute('aria-label', ui.title);
dialog.innerHTML = `
  <div class="pdf-sheet-frame">
    <header class="pdf-sheet-bar">
      <button type="button" class="pdf-sheet-back" autofocus><span aria-hidden="true">${rtl ? '→' : '←'}</span> ${ui.back}</button>
      <a class="pdf-sheet-download" download>${ui.download}</a>
    </header>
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
  .pdf-sheet-paper canvas{display:block;width:100%;max-width:760px;height:auto;margin:0 auto;background:#fff;box-shadow:0 2px 10px #20262b29}
  .pdf-sheet-paper p{padding:1rem}
  .pdf-sheet-pagination output{white-space:nowrap;font-variant-numeric:tabular-nums}
  @media print{.pdf-sheet-bar,.pdf-sheet-pagination{display:none!important}}
`;
const find = selector => dialog.querySelector(selector);
const back = find('.pdf-sheet-back');
const download = find('.pdf-sheet-download');
const paper = find('.pdf-sheet-paper');
const status = find('[role=status]');
const pager = find('.pdf-sheet-pagination');
const previous = find('.pdf-sheet-prev');
const next = find('.pdf-sheet-next');
const counter = find('output');
let state;

function dismiss() {
  if (!state) return;
  const closing = state;
  state = undefined;
  closing.render?.cancel();
  if (closing.loading) void closing.loading.destroy().catch(() => {});
  dialog.close();
  document.documentElement.classList.remove('pdf-sheet-open');
  paper.querySelector('canvas')?.remove();
  download.removeAttribute('href');
  closing.source.focus({preventScroll:true});
  window.scrollTo({left:closing.x, top:closing.y, behavior:'instant'});
}

async function showPage(current, number) {
  const revision = ++current.revision;
  current.render?.cancel();
  current.page = number;
  const stillCurrent = () => state === current && current.revision === revision;
  const total = current.pdf.numPages;
  pager.hidden = total < 2;
  previous.disabled = number <= 1;
  next.disabled = number >= total;
  counter.value = ui.page(number,total);
  paper.querySelector('canvas')?.remove();
  status.textContent = ui.loading;
  status.hidden = false;
  try {
    const page = await current.pdf.getPage(number);
    if (!stillCurrent()) return;
    const plain = page.getViewport({scale:1});
    const ratio = Math.min(2,Math.max(1,devicePixelRatio || 1));
    const viewport = page.getViewport({scale: Math.min(760, paper.clientWidth || innerWidth) * ratio / plain.width});
    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);
    canvas.setAttribute('role','img');
    canvas.setAttribute('aria-label',`${ui.title} ${ui.page(number,total)}`);
    current.render = page.render({canvas, viewport});
    await current.render.promise;
    if (!stillCurrent()) return;
    current.render = undefined;
    status.hidden = true;
    paper.append(canvas);
    paper.scrollTop = 0;
    page.cleanup();
  } catch (error) {
    if (stillCurrent()) {
      status.textContent = ui.failed;
      console.warn('Worksheet page could not be rendered',error);
    }
  }
}

async function open(source, url) {
  const requestedPage = Number(new URLSearchParams(url.hash.slice(1)).get('page')) || 1;
  url.hash = '';
  const current = {source,x:window.scrollX,y:window.scrollY,revision:0};
  state = current;
  if (!dialog.isConnected) { document.head.append(style); document.body.append(dialog); }
  download.href = url.href;
  download.download = source.getAttribute('download') || '';
  status.textContent = ui.loading;
  status.hidden = false;
  pager.hidden = true;
  document.documentElement.classList.add('pdf-sheet-open');
  dialog.showModal();
  back.focus({preventScroll:true});
  try {
    const { getDocument, GlobalWorkerOptions } = await import('./pdf.min.mjs');
    if (state !== current) return;
    GlobalWorkerOptions.workerSrc = new URL('./pdf.worker.min.mjs', import.meta.url).href;
    current.loading = getDocument({url:url.href,useSystemFonts:true,useWasm:false,isEvalSupported:false});
    current.pdf = await current.loading.promise;
    if (state === current) await showPage(current,Math.max(1,Math.min(current.pdf.numPages,Math.trunc(requestedPage))));
  } catch (error) {
    if (state === current) {
      status.textContent = ui.failed;
      console.warn('Worksheet PDF could not be opened',error);
    }
  }
}

back.addEventListener('click',dismiss);
dialog.addEventListener('cancel',event => { event.preventDefault(); dismiss(); });
previous.addEventListener('click',() => { if (state?.page > 1) void showPage(state,state.page - 1); });
next.addEventListener('click',() => { if (state?.pdf && state.page < state.pdf.numPages) void showPage(state,state.page + 1); });
const root = new URL('./',import.meta.url);
document.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || state) return;
  const source = event.target.closest?.('a[href]');
  if (!source || (source.hasAttribute('download') && !source.hasAttribute('data-pdf-viewer'))) return;
  const url = new URL(source.href);
  if (url.origin !== root.origin || !url.pathname.startsWith(root.pathname) || !url.pathname.endsWith('.pdf')) return;
  if (typeof dialog.showModal !== 'function') return;
  event.preventDefault();
  void open(source,url);
});
