'use strict';

PAGES.contatos = {
  render(el) {
    const draw = () => {
      const cs = Store.data.contacts;
      el.innerHTML = pageHeader('shieldCheck', 'Contatos de Emergência',
        'Cadastre, edite ou exclua pessoas de confiança que receberão os alertas do sistema.') + `
        <button class="btn primary block" id="add">${icon('plus')} Adicionar contato</button>
        <h3 class="section">Seus contatos</h3>
        ${cs.length ? `<div class="list">${cs.map(c => `
          <div class="card row">
            <span class="avatar">${icon('user')}</span>
            <div class="grow">
              <strong>${esc(c.name)}</strong>
              <small>${esc(c.phone)}</small>
              ${c.email ? `<small>${esc(c.email)}</small>` : ''}
            </div>
            <button class="icon-btn" data-edit="${c.id}" aria-label="Editar">${icon('pencil')}</button>
            <button class="icon-btn" data-del="${c.id}" aria-label="Excluir">${icon('trash')}</button>
          </div>`).join('')}</div>` : empty('user', 'Nenhum contato cadastrado ainda.')}`;

      $('#add', el).onclick = () => edit();
      $$('[data-edit]', el).forEach(b => b.onclick = () => edit(cs.find(c => c.id === b.dataset.edit)));
      $$('[data-del]', el).forEach(b => b.onclick = () => {
        const c = cs.find(x => x.id === b.dataset.del);
        confirmSheet(`Excluir ${esc(c.name)}?`, 'Este contato deixará de receber seus alertas.', () => {
          Store.data.contacts = Store.data.contacts.filter(x => x.id !== c.id);
          Store.save(); draw(); toast('Contato excluído');
        });
      });
    };

    const edit = c => formSheet({
      title: c ? 'Editar contato' : 'Novo contato',
      values: c || {},
      fields: [
        { name: 'name', label: 'Nome', placeholder: 'Ex.: Mãe, Amiga - Júlia', required: true, maxlength: 40 },
        { name: 'phone', label: 'Telefone com DDD', type: 'tel', placeholder: '(31) 9 9999-9999', required: true },
        { name: 'email', label: 'E-mail (opcional)', type: 'email', placeholder: 'nome@email.com' },
      ],
      onSave: v => {
        if (v.phone.replace(/\D/g, '').length < 10) { toast('Informe um telefone com DDD'); return false; }
        if (c) Object.assign(c, v);
        else Store.data.contacts.push({ id: uid(), ...v });
        Store.save(); draw();
        toast(c ? 'Contato atualizado' : 'Contato adicionado');
      },
    });

    draw();
  },
};
