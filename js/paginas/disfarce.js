'use strict';

const TEMAS = [
  { id: 'padrao', ic: 'eyeOff', t: 'Padrão (SafeHer)', d: 'Visual principal do app' },
  { id: 'calculadora', ic: 'calculator', t: 'Calculadora', d: 'Simples e discreto' },
  { id: 'notas', ic: 'notepad', t: 'Bloco de Notas', d: 'Parecido com um app de notas' },
  { id: 'noticias', ic: 'newspaper', t: 'Notícias', d: 'Visual de app de notícias' },
];

PAGES.disfarce = {
  render(el) {
    const g = Store.data.disguise;
    const draw = () => {
      el.innerHTML = pageHeader('eyeOff', 'Modo Disfarce',
        'Altere a aparência do app para um visual neutro e discreto, garantindo sua privacidade em momentos de risco.') + `
        <div class="panel">
          <h3 class="panel-title">Escolha o tema</h3>
          <div class="group">${TEMAS.map(t => `
            <div class="opt clickable" data-theme="${t.id}" role="radio" aria-checked="${g.theme === t.id}">
              <span class="theme-ic t-${t.id}">${icon(t.ic)}</span>
              <div class="grow"><strong>${t.t}</strong><small>${t.d}</small></div>
              <span class="radio ${g.theme === t.id ? 'on' : ''}"></span>
            </div>`).join('')}
          </div>
        </div>
        <div class="card row">
          <div class="grow"><strong>Ativar modo disfarce</strong><small>O app será reiniciado com o novo tema.</small></div>
          <button class="switch ${g.active ? 'on' : ''}" id="sw" role="switch" aria-checked="${g.active}" aria-label="Ativar modo disfarce"></button>
        </div>
        <label class="field mt"><span>Código para sair do disfarce</span>
          <input id="code" class="input" inputmode="numeric" maxlength="8" value="${esc(g.code)}">
        </label>
        <div class="card info">${icon('lock')}<div>
          <strong>Como voltar ao SafeHer</strong>
          <small>Calculadora: digite o código (${esc(g.code)}) e toque em “=”.<br>Bloco de Notas e Notícias: toque 3 vezes seguidas no título.</small>
        </div></div>`;

      $$('[data-theme]', el).forEach(o => o.onclick = () => {
        g.theme = o.dataset.theme;
        if (g.theme === 'padrao') g.active = false;
        Store.save(); draw();
      });
      $('#sw', el).onclick = () => {
        if (g.theme === 'padrao') { toast('Escolha um tema de disfarce primeiro'); return; }
        g.active = !g.active;
        Store.save(); draw();
        if (g.active) {
          toast('Modo disfarce ativado');
          setTimeout(showCover, 900);
        } else toast('Modo disfarce desativado');
      };
      const code = $('#code', el);
      code.oninput = () => { code.value = code.value.replace(/\D/g, ''); };
      code.onchange = () => {
        if (code.value.length < 3) { toast('Use um código com pelo menos 3 números'); code.value = g.code; return; }
        g.code = code.value; Store.save(); draw(); toast('Código atualizado');
      };
    };
    draw();
  },
};

/* ============ Telas de camuflagem ============ */
function showCover() {
  const g = Store.data.disguise;
  const c = $('#cover');
  closeSheet();
  c.hidden = false;
  c.className = 'cover cover-' + g.theme;
  document.title = { calculadora: 'Calculadora', notas: 'Notas', noticias: 'Notícias' }[g.theme];
  if (g.theme === 'calculadora') calcCover(c);
  else if (g.theme === 'notas') notesCover(c);
  else newsCover(c);
}

function hideCover() {
  const c = $('#cover');
  c.hidden = true;
  c.innerHTML = '';
  document.title = 'SafeHer';
}

function tripleTap(el, fn) {
  let n = 0, t;
  el.addEventListener('click', () => {
    n++;
    clearTimeout(t);
    t = setTimeout(() => { n = 0; }, 700);
    if (n >= 3) { n = 0; fn(); }
  });
}

function calcCover(c) {
  const keys = ['C', '±', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '0', '.', '⌫', '='];
  let expr = '';
  c.innerHTML = `<div class="calc">
    <div class="calc-display" id="cd">0</div>
    <div class="calc-keys">${keys.map(k => `<button data-k="${k}" class="${'÷×−+='.includes(k) ? 'op' : 'C±%⌫'.includes(k) ? 'fn' : ''}">${k}</button>`).join('')}</div>
  </div>`;
  const disp = $('#cd', c);
  $$('[data-k]', c).forEach(b => b.onclick = () => {
    const k = b.dataset.k;
    if (k === 'C') expr = '';
    else if (k === '⌫') expr = expr.slice(0, -1);
    else if (k === '=') {
      if (expr === Store.data.disguise.code) { expr = ''; hideCover(); return; }
      expr = calc(expr);
    }
    else if (k === '±') expr = expr.startsWith('-') ? expr.slice(1) : '-' + expr;
    else if (k === '%') expr = calc(expr + '/100');
    else expr += k;
    disp.textContent = expr || '0';
  });
}

function calc(e) {
  const js = e.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
  if (!/^[-+*/.\d]+$/.test(js)) return '';
  try {
    const r = Function('"use strict";return (' + js + ')')();
    return Number.isFinite(r) ? String(parseFloat(r.toFixed(10))) : '';
  } catch (err) { return ''; }
}

function notesCover(c) {
  const notas = [
    ['Lista de compras', 'Arroz, feijão, café, frutas, sabão em pó, pão de forma'],
    ['Receita de bolo de cenoura', '3 cenouras, 4 ovos, 1 xícara de óleo, 2 xícaras de açúcar...'],
    ['Ideias para o fim de semana', 'Feira de artesanato, cinema, visitar a vó'],
    ['Livros para ler', 'O Pequeno Príncipe, Dom Casmurro, A Hora da Estrela'],
    ['Lembretes', 'Pagar conta de luz até dia 10, levar o casaco para lavar'],
  ];
  c.innerHTML = `<div class="fake-app">
    <h1 id="ct">Notas</h1>
    <div class="fake-search">${icon('search')} Buscar</div>
    ${notas.map(([t, d]) => `<div class="fake-note"><strong>${t}</strong><span>${d}</span></div>`).join('')}
  </div>`;
  tripleTap($('#ct', c), hideCover);
}

function newsCover(c) {
  const news = [
    ['Tempo', 'Previsão indica semana de sol e temperaturas amenas na capital', '#f6c177'],
    ['Esportes', 'Time da casa vence clássico e assume a liderança do campeonato', '#8fc1a9'],
    ['Cultura', 'Festival de música gratuito acontece no parque neste fim de semana', '#c6a0d8'],
    ['Economia', 'Feiras livres registram queda no preço de frutas e verduras', '#9db4e0'],
    ['Saúde', 'Campanha de vacinação é ampliada para novos grupos', '#f2a7a7'],
  ];
  c.innerHTML = `<div class="fake-app">
    <h1 id="ct">Notícias</h1>
    <div class="news-tabs"><b>Destaques</b><span>Brasil</span><span>Esportes</span><span>Cultura</span></div>
    ${news.map(([cat, t, col]) => `<div class="news-item"><span class="thumb" style="background:${col}"></span><div><small>${cat}</small><p>${t}</p></div></div>`).join('')}
  </div>`;
  tripleTap($('#ct', c), hideCover);
}
