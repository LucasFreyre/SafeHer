'use strict';

/* ============ Utilidades ============ */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const PAGES = {};

const ICONS = {
  chevronLeft: '<path d="m15 18-6-6 6-6"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  shieldCheck: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 0 0-16 0"/>',
  pencil: '<path d="M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  notebook: '<path d="M2 6h4M2 10h4M2 14h4M2 18h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M16 2v20"/>',
  image: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
  eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff: '<path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/><path d="m2 2 20 20"/>',
  calculator: '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M8 6h8M16 14v4M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M8 18h.01M12 18h.01"/>',
  notepad: '<path d="M8 2v4M12 2v4M16 2v4"/><rect width="16" height="18" x="4" y="4" rx="2"/><path d="M8 10h6M8 14h8M8 18h5"/>',
  newspaper: '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8M15 18h-5M10 6h8v4h-8V6Z"/>',
  mapPin: '<path d="M20 10c0 4.99-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 14.99 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  bookOpen: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  scale: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10M12 3v18M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  fileText: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',
  home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  message: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>',
  send: '<path d="M14.54 21.69a.5.5 0 0 0 .94-.03l6.5-19a.5.5 0 0 0-.64-.64l-19 6.5a.5.5 0 0 0-.03.94l7.93 3.18a2 2 0 0 1 1.11 1.11z"/><path d="m21.85 2.15-10.94 10.94"/>',
  checkCircle: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  hospital: '<path d="M12 6v4M14 8h-4M14 14h-4M14 18h-4"/><path d="M18 12h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2"/><path d="M18 22V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v18"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4M12 17h.01"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
};

function icon(name, cls = '') {
  return `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const pad = n => String(n).padStart(2, '0');
const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/* ============ Datas ============ */
const MESES = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
const MESES_LONGOS = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

function isoDate(d = new Date()) { return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
function daysFrom(n) { const d = new Date(); d.setDate(d.getDate() + n); return isoDate(d); }
function parseDate(iso) { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); }
function nowLocal(d = new Date()) { return `${isoDate(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}`; }
function fmtDate(iso) { const d = parseDate(iso.slice(0, 10)); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`; }
function fmtDateTime(local) { return `${fmtDate(local)} - ${local.slice(11, 16)}`; }
function weekKey() { const d = new Date(); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return isoDate(d); }

function maskPhone(v) {
  const d = v.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 3)} ${d.slice(3, 7)}-${d.slice(7)}`;
}

/* ============ Armazenamento (fica só neste aparelho) ============ */
function emptyData() {
  return {
    name: '',
    contacts: [],
    diary: [],
    disguise: { theme: 'padrao', active: false, code: '1234' },
    plan: null,
    reports: [],
    tasks: [],
    tasksDay: isoDate(),
    tasksWeek: weekKey(),
    events: [],
  };
}

function demoData() {
  const d = emptyData();
  const ago = (days, h, m) => { const x = new Date(); x.setDate(x.getDate() - days); x.setHours(h, m, 0, 0); return nowLocal(x); };
  d.contacts = [
    { id: uid(), name: 'Mãe', phone: '(31) 9 9876-5432', email: 'mae@email.com' },
    { id: uid(), name: 'Irmã', phone: '(31) 9 8765-4321', email: 'irma@email.com' },
    { id: uid(), name: 'Amiga - Júlia', phone: '(31) 9 7654-3210', email: 'julia@email.com' },
  ];
  d.diary = [
    { id: uid(), date: ago(0, 14, 32), text: 'Ele ficou muito agressivo hoje depois que eu falei com minha amiga no telefone. Gritou comigo e bateu a porta.', image: null },
    { id: uid(), date: ago(2, 22, 17), text: 'Discutimos novamente. Ele controlou meu celular e perguntou onde eu estava a tarde toda.', image: null },
    { id: uid(), date: ago(4, 18, 45), text: 'Ele me xingou e me empurrou durante a discussão.', image: null },
  ];
  d.tasks = [
    { id: uid(), title: 'Beber água', sub: '', scope: 'hoje', done: false, count: 2, target: 8 },
    { id: uid(), title: 'Tomar remédio', sub: '08:00', scope: 'hoje', done: true },
    { id: uid(), title: 'Fazer uma atividade prazerosa', sub: '30 min', scope: 'hoje', done: false },
    { id: uid(), title: 'Organizar o quarto', sub: '15 min', scope: 'hoje', done: false },
    { id: uid(), title: 'Ler um pouco', sub: '20 min', scope: 'hoje', done: false },
    { id: uid(), title: 'Conversar com uma amiga', sub: '1 vez na semana', scope: 'semana', done: false },
    { id: uid(), title: 'Caminhada ao ar livre', sub: '40 min', scope: 'semana', done: false },
  ];
  d.events = [
    { id: uid(), title: 'Consulta médica', date: daysFrom(3), time: '08:00', place: 'UBS Centro' },
    { id: uid(), title: 'Consulta psicológica', date: daysFrom(10), time: '14:00', place: 'Online' },
    { id: uid(), title: 'Reunião importante', date: daysFrom(16), time: '10:00', place: 'Trabalho' },
    { id: uid(), title: 'Exame de rotina', date: daysFrom(24), time: '09:30', place: 'Laboratório' },
  ];
  return d;
}

const Store = {
  key: 'safeher-v1',
  data: null,
  load() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(this.key)); } catch (e) { /* sem armazenamento */ }
    this.data = saved ? Object.assign(emptyData(), saved) : demoData();
    if (!saved) this.save();
  },
  save() {
    try { localStorage.setItem(this.key, JSON.stringify(this.data)); return true; }
    catch (e) { toast('Não foi possível salvar: armazenamento cheio.'); return false; }
  },
  wipe() { this.data = emptyData(); this.save(); },
};

/* ============ Navegação ============ */
let navDepth = 0;
function go(route) { location.hash = '#/' + route; }
function back() { navDepth > 1 ? history.back() : go(''); }

function router() {
  navDepth++;
  const parts = location.hash.replace(/^#\/?/, '').split('/');
  const name = PAGES[parts[0]] ? parts[0] : 'inicio';
  const page = PAGES[name];
  closeSheet();
  const el = $('#screen');
  el.className = 'screen page-' + name;
  el.innerHTML = '';
  page.render(el, parts.slice(1));
  el.scrollTop = 0;
  const tab = page.tab ?? 'recursos';
  $$('.tab').forEach(t => t.classList.toggle('active', t.dataset.go === tab));
}

function quickExit() {
  location.replace('https://www.google.com.br');
}

/* ============ Componentes ============ */
function pageHeader(ic, title, desc) {
  return `<header>
    <button class="back" data-back aria-label="Voltar">${icon('chevronLeft')}</button>
    <div class="ph-title"><span class="ph-ic">${icon(ic)}</span><h1>${title}</h1></div>
    ${desc ? `<p class="ph-desc">${desc}</p>` : ''}
  </header>`;
}

function empty(ic, text) {
  return `<div class="empty">${icon(ic)}<p>${text}</p></div>`;
}

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove('show'), 2600);
}

function openSheet(html, onMount) {
  const s = $('#sheet');
  s.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><div class="sheet-handle"></div>${html}</div>`;
  requestAnimationFrame(() => s.classList.add('open'));
  s.onclick = e => { if (e.target === s) closeSheet(); };
  $$('[data-close]', s).forEach(b => b.onclick = closeSheet);
  if (onMount) onMount(s.firstElementChild);
}

function closeSheet() {
  const s = $('#sheet');
  s.classList.remove('open');
  s.innerHTML = '';
}

function sheetHead(title) {
  return `<div class="sheet-head"><h2>${title}</h2><button type="button" class="icon-btn" data-close aria-label="Fechar">${icon('x')}</button></div>`;
}

/**
 * Formulário em folha inferior.
 * fields: [{ name, label, type, placeholder, required, options, rows }]
 * onSave(valores, form) pode ser assíncrono; retornar false mantém a folha aberta.
 */
function formSheet({ title, fields, values = {}, submitLabel = 'Salvar', onSave, extra = '' }) {
  const html = fields.map(f => {
    const v = values[f.name] ?? f.value ?? '';
    const req = f.required ? 'required' : '';
    const ph = esc(f.placeholder || '');
    let input;
    if (f.type === 'textarea') {
      input = `<textarea name="${f.name}" rows="${f.rows || 5}" placeholder="${ph}" ${req}>${esc(v)}</textarea>`;
    } else if (f.type === 'select') {
      input = `<select name="${f.name}">${f.options.map(([val, lab]) => `<option value="${val}" ${val === v ? 'selected' : ''}>${lab}</option>`).join('')}</select>`;
    } else if (f.type === 'file') {
      input = `<input type="file" name="${f.name}" accept="${f.accept || ''}">`;
    } else {
      input = `<input type="${f.type || 'text'}" name="${f.name}" value="${esc(v)}" placeholder="${ph}" ${req} ${f.maxlength ? `maxlength="${f.maxlength}"` : ''}>`;
    }
    return `<label class="field"><span>${f.label}</span>${input}</label>`;
  }).join('');

  openSheet(`<form novalidate>${sheetHead(title)}${html}${extra}<button class="btn primary block" type="submit">${submitLabel}</button></form>`, sh => {
    const form = $('form', sh);
    $$('input[type=tel]', form).forEach(i => i.oninput = () => { i.value = maskPhone(i.value); });
    form.onsubmit = async e => {
      e.preventDefault();
      const missing = fields.find(f => f.required && !String(form.elements[f.name].value).trim());
      if (missing) { toast(`Preencha o campo "${missing.label}"`); form.elements[missing.name].focus(); return; }
      const data = {};
      for (const [k, val] of new FormData(form)) data[k] = typeof val === 'string' ? val.trim() : val;
      const btn = $('[type=submit]', form);
      btn.disabled = true;
      try {
        if ((await onSave(data, form)) !== false) closeSheet();
      } finally { btn.disabled = false; }
    };
  });
}

function confirmSheet(title, text, onYes, yesLabel = 'Excluir') {
  openSheet(`${sheetHead(title)}<p class="muted" style="font-size:13px">${text}</p>
    <div class="btn-row"><button class="btn ghost" data-close>Cancelar</button><button class="btn danger" id="yes">${yesLabel}</button></div>`, sh => {
    $('#yes', sh).onclick = () => { closeSheet(); onYes(); };
  });
}

function compressImage(file, max = 900) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const s = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * s);
      c.height = Math.round(img.height * s);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL('image/jpeg', 0.72));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Imagem inválida')); };
    img.src = url;
  });
}
