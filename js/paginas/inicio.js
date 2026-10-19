'use strict';

const FEATURES = [
  { id: 'contatos', ic: 'shieldCheck', t: 'Contatos de Emergência', d: 'Pessoas de confiança' },
  { id: 'diario', ic: 'notebook', t: 'Diário de Bordo', d: 'Registre acontecimentos' },
  { id: 'disfarce', ic: 'eyeOff', t: 'Modo Disfarce', d: 'Camufle o aplicativo' },
  { id: 'mapa', ic: 'mapPin', t: 'Mapa de Apoio', d: 'Delegacias e ONGs' },
  { id: 'cartilha', ic: 'bookOpen', t: 'Cartilha de Direitos', d: 'Leis e informações' },
  { id: 'chat', ic: 'message', t: 'Chat de Apoio', d: 'Orientação guiada' },
  { id: 'plano', ic: 'shield', t: 'Plano de Segurança', d: 'Prepare-se com calma' },
  { id: 'relatorios', ic: 'fileText', t: 'Relatórios e Evidências', d: 'Exporte em PDF' },
  { id: 'autocuidado', ic: 'checkCircle', t: 'Meu Autocuidado', d: 'Tarefas diárias' },
  { id: 'agenda', ic: 'calendar', t: 'Minha Agenda', d: 'Lembretes e consultas' },
];

PAGES.inicio = {
  tab: '',
  render(el) {
    const d = Store.data;
    const next = d.events.filter(e => e.date >= isoDate()).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))[0];
    el.innerHTML = `
      <div class="home-top">
        <div class="brand">${icon('shieldCheck')}<span>SafeHer</span></div>
        <button class="exit-btn" id="exit" title="Sai do app e abre o Google">${icon('x')} Saída rápida</button>
      </div>
      <h1 class="hello">Olá${d.name ? ', ' + esc(d.name) : ''}!</h1>
      <p class="ph-desc">Você não está sozinha. Estamos aqui para te ajudar.</p>

      <button class="sos" id="sos">
        <span class="sos-ring">SOS</span>
        <span><strong>Preciso de ajuda</strong><small>Ligar para a emergência ou avisar seus contatos de confiança</small></span>
      </button>

      ${next ? `
      <h3 class="section">Próximo compromisso</h3>
      <div class="card row clickable" data-go="agenda">
        <div class="datebox"><b>${pad(parseDate(next.date).getDate())}</b><small>${MESES[parseDate(next.date).getMonth()]}</small></div>
        <div class="grow"><strong>${esc(next.title)}</strong><small>${esc(next.time)}${next.place ? ' · ' + esc(next.place) : ''}</small></div>
        ${icon('chevronRight', 'chev')}
      </div>` : ''}

      <h3 class="section">Recursos</h3>
      <div class="grid">
        ${FEATURES.map(f => `
          <button class="tile clickable" data-go="${f.id}">
            <span class="ph-ic">${icon(f.ic)}</span>
            <strong>${f.t}</strong><small>${f.d}</small>
          </button>`).join('')}
      </div>

      <h3 class="section">Telefones úteis</h3>
      <div class="hotlines">
        <a href="tel:190" class="card hot">190<small>Polícia Militar</small></a>
        <a href="tel:180" class="card hot">180<small>Central da Mulher</small></a>
      </div>`;
    $('#exit', el).onclick = quickExit;
    $('#sos', el).onclick = openSOS;
  },
};

function openSOS() {
  const msg = encodeURIComponent('Preciso de ajuda. Por favor, entre em contato comigo o quanto antes.');
  const cs = Store.data.contacts;
  openSheet(`${sheetHead('Precisa de ajuda agora?')}
    <div class="sos-actions">
      <a class="btn primary block" href="tel:190">${icon('phone')} Ligar 190 · Polícia Militar</a>
      <a class="btn soft block" href="tel:180">${icon('phone')} Ligar 180 · Central da Mulher</a>
    </div>
    <h3 class="section">Avisar contatos de confiança</h3>
    ${cs.length ? `<div class="list">${cs.map(c => {
      const n = c.phone.replace(/\D/g, '');
      return `<div class="card row">
        <span class="avatar">${icon('user')}</span>
        <div class="grow"><strong>${esc(c.name)}</strong><small>${esc(c.phone)}</small></div>
        <a class="icon-btn" href="sms:${n}?body=${msg}" aria-label="Enviar SMS">${icon('message')}</a>
        <a class="icon-btn" href="tel:${n}" aria-label="Ligar">${icon('phone')}</a>
      </div>`;
    }).join('')}</div>` : `<p class="empty">Nenhum contato cadastrado. <a href="#/contatos">Adicionar contatos</a></p>`}`);
}

PAGES.recursos = {
  tab: 'recursos',
  render(el) {
    el.innerHTML = `
      <div class="ph-title"><span class="ph-ic">${icon('shieldCheck')}</span><h1>Recursos</h1></div>
      <p class="ph-desc">Tudo o que o SafeHer oferece para sua proteção e bem-estar.</p>
      <div class="list">
        ${FEATURES.map(f => `
          <div class="card row clickable" data-go="${f.id}">
            <span class="ph-ic sm">${icon(f.ic)}</span>
            <div class="grow"><strong>${f.t}</strong><small>${f.d}</small></div>
            ${icon('chevronRight', 'chev')}
          </div>`).join('')}
      </div>`;
  },
};

PAGES.perfil = {
  tab: 'perfil',
  render(el) {
    const d = Store.data;
    el.innerHTML = `
      <div class="profile-head">
        <span class="avatar xl">${icon('user')}</span>
        <h1 id="pname">${d.name ? esc(d.name) : 'Meu perfil'}</h1>
        <small>Seus dados ficam salvos apenas neste aparelho.</small>
      </div>
      <label class="field"><span>Como você quer ser chamada?</span>
        <input id="nome" class="input" value="${esc(d.name)}" placeholder="Seu nome ou apelido" maxlength="30">
      </label>
      <div class="group">
        <div class="opt clickable" data-go="disfarce">
          <span class="ph-ic sm">${icon('eyeOff')}</span>
          <div class="grow"><strong>Modo disfarce</strong><small>${d.disguise.active ? 'Ativado' : 'Desativado'}</small></div>
          ${icon('chevronRight', 'chev')}
        </div>
        <div class="opt clickable" data-go="contatos">
          <span class="ph-ic sm">${icon('shieldCheck')}</span>
          <div class="grow"><strong>Contatos de emergência</strong><small>${d.contacts.length} cadastrado(s)</small></div>
          ${icon('chevronRight', 'chev')}
        </div>
        <div class="opt clickable" data-go="relatorios">
          <span class="ph-ic sm">${icon('fileText')}</span>
          <div class="grow"><strong>Relatórios em PDF</strong><small>${d.reports.length} gerado(s)</small></div>
          ${icon('chevronRight', 'chev')}
        </div>
      </div>
      <div class="card info">${icon('alert')}<div><strong>Saída rápida</strong><small>Na tela inicial, toque em “Saída rápida” para fechar o SafeHer na hora e abrir o Google.</small></div></div>
      <button class="btn danger block mt" id="wipe">${icon('trash')} Apagar todos os dados</button>`;

    $('#nome', el).oninput = e => {
      d.name = e.target.value.trim();
      Store.save();
      $('#pname', el).textContent = d.name || 'Meu perfil';
    };
    $('#wipe', el).onclick = () => confirmSheet(
      'Apagar todos os dados?',
      'Contatos, registros do diário, plano de segurança, tarefas e agenda serão apagados deste aparelho. Essa ação não pode ser desfeita.',
      () => { Store.wipe(); toast('Todos os dados foram apagados'); router(); },
      'Apagar tudo'
    );
  },
};
