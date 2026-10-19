'use strict';

// Locais ilustrativos (x/y = posição em % no mapa desenhado)
const LOCAIS = [
  { id: 'l1', nome: 'Delegacia da Mulher', cat: 'delegacias', end: 'Av. Afonso Pena, 1234 - Centro', dist: 1.2, horario: 'Aberto 24h', x: 72, y: 22 },
  { id: 'l2', nome: 'Centro de Referência da Mulher', cat: 'centros', end: 'Rua da Bahia, 560 - Centro', dist: 0.8, horario: 'Seg. a sex., 8h às 18h', x: 14, y: 36 },
  { id: 'l3', nome: 'ONG Rede Mulheres Unidas', cat: 'ongs', end: 'Rua dos Timbiras, 980 - Funcionários', dist: 2.1, horario: 'Seg. a sáb., 9h às 17h', x: 36, y: 70 },
  { id: 'l4', nome: 'Hospital Municipal', cat: 'hospitais', end: 'Av. Alfredo Balena, 110 - Santa Efigênia', dist: 2.6, horario: 'Pronto-socorro 24h', x: 82, y: 62 },
  { id: 'l5', nome: 'Delegacia de Plantão', cat: 'delegacias', end: 'Av. Augusto de Lima, 1800 - Barro Preto', dist: 3.0, horario: 'Aberto 24h', x: 10, y: 84 },
  { id: 'l6', nome: 'UPA Centro-Sul', cat: 'hospitais', end: 'Rua Domingos Vieira, 488 - Santa Efigênia', dist: 1.9, horario: 'Aberto 24h', x: 58, y: 88 },
  { id: 'l7', nome: 'Instituto Coletivo Elas', cat: 'ongs', end: 'Rua Gonçalves Dias, 220 - Lourdes', dist: 1.5, horario: 'Seg. a sex., 10h às 19h', x: 30, y: 14 },
  { id: 'l8', nome: 'Defensoria Pública - Núcleo da Mulher', cat: 'centros', end: 'Rua Paracatu, 304 - Barro Preto', dist: 2.4, horario: 'Seg. a sex., 8h às 17h', x: 90, y: 40 },
];

const CATS = [['todos', 'Todos'], ['delegacias', 'Delegacias'], ['ongs', 'ONGs'], ['centros', 'Centros de Referência'], ['hospitais', 'Hospitais']];
const CAT_ICON = { delegacias: 'shield', ongs: 'heart', centros: 'home', hospitais: 'hospital' };

const MAP_SVG = `<svg viewBox="0 0 300 200" aria-hidden="true">
  <rect width="300" height="200" fill="#f5eff2"/>
  <rect x="196" y="112" width="70" height="44" rx="8" fill="#e2efe1"/>
  <rect x="22" y="104" width="44" height="30" rx="6" fill="#e2efe1"/>
  <g stroke="#fff" stroke-linecap="round" fill="none">
    <g stroke-width="9">
      <path d="M-10 64 L310 44"/><path d="M-10 150 L310 176"/>
      <path d="M92 -10 L70 210"/><path d="M190 -10 L232 210"/>
      <path d="M-10 214 L310 -14"/>
    </g>
    <g stroke-width="4">
      <path d="M-10 104 L310 108"/><path d="M140 -10 L148 210"/>
      <path d="M40 -10 L20 210"/><path d="M250 -10 L276 210"/>
      <path d="M-10 26 L310 10"/><path d="M-10 186 L310 196"/>
    </g>
  </g>
</svg>`;

PAGES.mapa = {
  render(el) {
    let cat = 'todos', q = '', sel = null;
    el.innerHTML = pageHeader('mapPin', 'Mapa de Apoio',
      'Encontre pontos de apoio próximos a você, como Delegacias, ONGs, Centros de Referência e Hospitais.') + `
      <div class="search">${icon('search')}<input id="q" placeholder="Buscar por endereço ou local" autocomplete="off"></div>
      <div class="chips" id="chips"></div>
      <div class="map">${MAP_SVG}<span class="me" title="Você está aqui"></span><div id="pins"></div></div>
      <div id="sel"></div>
      <h3 class="section">Locais próximos</h3>
      <div class="list" id="lista"></div>
      <p class="note">Locais e endereços ilustrativos, para demonstração.</p>`;

    const update = () => {
      const vis = LOCAIS
        .filter(l => (cat === 'todos' || l.cat === cat) && norm(l.nome + ' ' + l.end).includes(norm(q)))
        .sort((a, b) => a.dist - b.dist);
      if (!vis.includes(sel)) sel = vis[0] || null;

      $('#chips', el).innerHTML = CATS.map(([id, lab]) => `<button class="${id === cat ? 'on' : ''}" data-cat="${id}">${lab}</button>`).join('');
      $('#pins', el).innerHTML = vis.map(l => `
        <button class="pin ${l === sel ? 'sel' : ''}" data-pin="${l.id}" style="left:${l.x}%;top:${l.y}%" aria-label="${esc(l.nome)}">${icon('mapPin')}</button>`).join('');

      $('#sel', el).innerHTML = sel ? `
        <div class="card place-card">
          <div class="row">
            <span class="ph-ic">${icon(CAT_ICON[sel.cat])}</span>
            <div class="grow">
              <strong>${esc(sel.nome)}</strong>
              <small>${dist(sel)} · ${esc(sel.end)}</small>
              <small>${icon('clock', 'chev')} ${esc(sel.horario)}</small>
            </div>
          </div>
          <div class="place-actions">
            <a class="btn soft" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(sel.end)}">${icon('mapPin')} Como chegar</a>
            <a class="btn ghost" href="tel:180">${icon('phone')} Ligar 180</a>
          </div>
        </div>` : empty('search', 'Nenhum local encontrado.');

      $('#lista', el).innerHTML = vis.filter(l => l !== sel).map(l => `
        <div class="card row clickable" data-pin="${l.id}">
          <span class="ph-ic sm">${icon(CAT_ICON[l.cat])}</span>
          <div class="grow"><strong>${esc(l.nome)}</strong><small>${dist(l)} · ${esc(l.end)}</small></div>
          ${icon('chevronRight', 'chev')}
        </div>`).join('');

      $$('[data-cat]', el).forEach(b => b.onclick = () => { cat = b.dataset.cat; update(); });
      $$('[data-pin]', el).forEach(b => b.onclick = () => {
        sel = LOCAIS.find(l => l.id === b.dataset.pin);
        update();
        $('.map', el).scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    };

    $('#q', el).oninput = e => { q = e.target.value; update(); };
    update();
  },
};

function dist(l) { return l.dist.toFixed(1).replace('.', ',') + ' km'; }
