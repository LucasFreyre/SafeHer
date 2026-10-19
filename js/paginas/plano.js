'use strict';

const LUGARES = [
  { id: 'familia', ic: 'home', t: 'Casa de familiar/amigo' },
  { id: 'delegacia', ic: 'shield', t: 'Delegacia da Mulher' },
  { id: 'centro', ic: 'shieldCheck', t: 'Centro de Referência' },
  { id: 'outro', ic: 'mapPin', t: 'Outro local' },
];
const DOCS = [
  'RG e CPF',
  'Certidão de nascimento ou casamento',
  'Documentos dos filhos',
  'Cartão do SUS e carteira de vacinação',
  'Carteira de trabalho',
  'Cartões bancários e algum dinheiro',
  'Remédios de uso contínuo',
  'Celular, carregador e chaves reserva',
  'Cópias de boletins e medidas protetivas',
];
const STEPS = ['Onde ir', 'Documentos', 'Contatos', 'Finalizar'];

PAGES.plano = {
  render(el) {
    const blank = { place: '', placeDetail: '', docs: [], contacts: [], codeWord: '', notes: '' };
    let editing = !Store.data.plan;
    let step = 0;
    let draft = JSON.parse(JSON.stringify(Store.data.plan || blank));

    const head = () => pageHeader('shield', 'Plano de Segurança',
      'Um assistente passo a passo para te ajudar a elaborar um plano de fuga/ação emergencial.');

    const summary = p => {
      const lugar = LUGARES.find(l => l.id === p.place);
      const contatos = Store.data.contacts.filter(c => p.contacts.includes(c.id));
      return `
        <div class="sum-block"><h4>Onde ir</h4><p>${lugar ? lugar.t : '—'}${p.placeDetail ? ' — ' + esc(p.placeDetail) : ''}</p></div>
        <div class="sum-block"><h4>O que levar</h4>${p.docs.length ? `<ul>${p.docs.map(d => `<li>${esc(d)}</li>`).join('')}</ul>` : '<p>Nenhum item selecionado</p>'}</div>
        <div class="sum-block"><h4>Quem avisar</h4><p>${contatos.length ? contatos.map(c => `${esc(c.name)} · ${esc(c.phone)}`).join('<br>') : 'Nenhum contato selecionado'}</p></div>
        ${p.codeWord ? `<div class="sum-block"><h4>Palavra-código</h4><p>${esc(p.codeWord)}</p></div>` : ''}
        ${p.notes ? `<div class="sum-block"><h4>Observações</h4><p class="pre">${esc(p.notes)}</p></div>` : ''}`;
    };

    const draw = () => {
      if (!editing) {
        el.innerHTML = head() + `
          <div class="card">${summary(Store.data.plan)}</div>
          <div class="btn-row">
            <button class="btn ghost" id="edit">${icon('pencil')} Editar plano</button>
            <button class="btn primary" data-go="relatorios">${icon('fileText')} Exportar</button>
          </div>`;
        $('#edit', el).onclick = () => { editing = true; step = 0; draw(); };
        return;
      }

      let body = '';
      if (step === 0) {
        body = `
          <p class="step-title"><span>1.</span> Onde ir</p>
          <p class="ph-desc">Escolha um local seguro para ir, caso precise sair rapidamente.</p>
          <div class="list">${LUGARES.map(l => `
            <div class="card opt clickable" data-place="${l.id}">
              <span class="ph-ic sm">${icon(l.ic)}</span><div class="grow">${l.t}</div>
              <span class="radio ${draft.place === l.id ? 'on' : ''}"></span>
            </div>`).join('')}</div>
          ${draft.place ? `<label class="field mt"><span>Endereço ou referência (opcional)</span>
            <input class="input" id="pd" value="${esc(draft.placeDetail)}" placeholder="Ex.: casa da tia Ana, Rua das Flores, 45"></label>` : ''}`;
      } else if (step === 1) {
        body = `
          <p class="step-title"><span>2.</span> Documentos e itens</p>
          <p class="ph-desc">Marque o que separar. Se possível, deixe uma bolsa pronta ou cópias com alguém de confiança.</p>
          <div class="group">${DOCS.map((d, i) => `
            <div class="opt clickable" data-doc="${i}">
              <span class="checkbox ${draft.docs.includes(d) ? 'on' : ''}">${icon('check')}</span><div class="grow">${d}</div>
            </div>`).join('')}</div>`;
      } else if (step === 2) {
        const cs = Store.data.contacts;
        body = `
          <p class="step-title"><span>3.</span> Contatos</p>
          <p class="ph-desc">Quem você vai avisar quando precisar agir?</p>
          ${cs.length ? `<div class="group">${cs.map(c => `
            <div class="opt clickable" data-ct="${c.id}">
              <span class="checkbox ${draft.contacts.includes(c.id) ? 'on' : ''}">${icon('check')}</span>
              <div class="grow"><strong>${esc(c.name)}</strong><small>${esc(c.phone)}</small></div>
            </div>`).join('')}</div>`
            : `<div class="card">${empty('user', 'Você ainda não tem contatos cadastrados.')}<button class="btn soft block" data-go="contatos">Cadastrar contatos</button></div>`}
          <label class="field mt"><span>Palavra-código (opcional)</span>
            <input class="input" id="cw" value="${esc(draft.codeWord)}" placeholder="Ex.: “comprei pão”"></label>
          <small>Combine com seus contatos uma palavra que signifique “preciso de ajuda”.</small>`;
      } else {
        body = `
          <p class="step-title"><span>4.</span> Finalizar</p>
          <p class="ph-desc">Revise seu plano. Ele fica salvo apenas neste aparelho.</p>
          <div class="card">${summary(draft)}</div>
          <label class="field mt"><span>Observações (opcional)</span>
            <textarea class="input" id="nt" rows="3" placeholder="Ex.: melhor horário para sair, rota, onde a bolsa está guardada">${esc(draft.notes)}</textarea></label>`;
      }

      el.innerHTML = head() + `
        <div class="stepper">${STEPS.map((s, i) => `
          <div class="st ${i < step ? 'done' : ''} ${i === step ? 'cur' : ''}"><span class="dot">${i < step ? icon('check') : i + 1}</span><small>${s}</small></div>`).join('')}
        </div>
        ${body}
        <div class="btn-row">
          ${step > 0 ? `<button class="btn ghost" id="prev">Voltar</button>` : ''}
          <button class="btn primary" id="next">${step === 3 ? 'Salvar plano' : 'Próximo'}</button>
        </div>`;

      $$('[data-place]', el).forEach(o => o.onclick = () => { draft.place = o.dataset.place; draw(); });
      $$('[data-doc]', el).forEach(o => o.onclick = () => {
        const d = DOCS[o.dataset.doc];
        draft.docs = draft.docs.includes(d) ? draft.docs.filter(x => x !== d) : [...draft.docs, d];
        draw();
      });
      $$('[data-ct]', el).forEach(o => o.onclick = () => {
        const id = o.dataset.ct;
        draft.contacts = draft.contacts.includes(id) ? draft.contacts.filter(x => x !== id) : [...draft.contacts, id];
        draw();
      });
      const bindText = (sel, key) => { const i = $(sel, el); if (i) i.oninput = () => { draft[key] = i.value.trim(); }; };
      bindText('#pd', 'placeDetail');
      bindText('#cw', 'codeWord');
      bindText('#nt', 'notes');

      if ($('#prev', el)) $('#prev', el).onclick = () => { step--; draw(); el.scrollTop = 0; };
      $('#next', el).onclick = () => {
        if (step === 0 && !draft.place) { toast('Escolha um local para continuar'); return; }
        if (step < 3) { step++; draw(); el.scrollTop = 0; return; }
        Store.data.plan = { ...draft, savedAt: new Date().toISOString() };
        Store.save();
        editing = false;
        draw();
        toast('Plano de segurança salvo');
      };
    };
    draw();
  },
};
