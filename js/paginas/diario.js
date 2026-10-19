'use strict';

PAGES.diario = {
  render(el) {
    const draw = () => {
      const list = [...Store.data.diary].sort((a, b) => b.date.localeCompare(a.date));
      el.innerHTML = pageHeader('notebook', 'Diário de Bordo',
        'Registre acontecimentos do seu dia. Seus relatos ficam guardados apenas neste aparelho e podem ser exportados em um PDF protegido por senha.') + `
        <button class="btn primary block" id="add">${icon('plus')} Novo registro</button>
        <h3 class="section">Meus registros</h3>
        ${list.length ? `<div class="list">${list.map(r => `
          <div class="card row diary-card clickable" data-id="${r.id}">
            <div class="grow">
              <small>${fmtDateTime(r.date)}</small>
              <p class="clamp">${esc(r.text)}</p>
            </div>
            ${r.image ? `<span class="att" title="Foto anexada">${icon('image')}</span>` : ''}
            ${icon('chevronRight', 'chev')}
          </div>`).join('')}</div>` : empty('notebook', 'Nenhum registro ainda. Anote datas, horários e o que aconteceu.')}`;

      $('#add', el).onclick = () => edit();
      $$('[data-id]', el).forEach(c => c.onclick = () => view(Store.data.diary.find(r => r.id === c.dataset.id)));
    };

    const view = r => openSheet(`${sheetHead(fmtDateTime(r.date))}
      <p class="prose pre">${esc(r.text)}</p>
      ${r.image ? `<img class="evid" src="${r.image}" alt="Foto anexada ao registro">` : ''}
      <div class="btn-row">
        <button class="btn ghost" id="ed">${icon('pencil')} Editar</button>
        <button class="btn danger" id="del">${icon('trash')} Excluir</button>
      </div>`, sh => {
      $('#ed', sh).onclick = () => edit(r);
      $('#del', sh).onclick = () => confirmSheet('Excluir registro?', 'O relato e a foto anexada serão apagados.', () => {
        Store.data.diary = Store.data.diary.filter(x => x.id !== r.id);
        Store.save(); draw(); toast('Registro excluído');
      });
    });

    const edit = r => formSheet({
      title: r ? 'Editar registro' : 'Novo registro',
      values: r || { date: nowLocal() },
      fields: [
        { name: 'date', label: 'Data e hora', type: 'datetime-local', required: true },
        { name: 'text', label: 'O que aconteceu?', type: 'textarea', rows: 6, required: true,
          placeholder: 'Descreva com detalhes: o que foi dito ou feito, onde, quem presenciou...' },
        { name: 'foto', label: r && r.image ? 'Trocar foto (opcional)' : 'Anexar foto (opcional)', type: 'file', accept: 'image/*' },
      ],
      onSave: async v => {
        let image = r ? r.image : null;
        if (v.foto && v.foto.size) {
          try { image = await compressImage(v.foto); }
          catch (e) { toast('Não foi possível ler a imagem'); return false; }
        }
        const rec = { date: v.date, text: v.text, image };
        if (r) Object.assign(r, rec);
        else Store.data.diary.push({ id: uid(), ...rec });
        if (!Store.save()) return false;
        draw(); toast(r ? 'Registro atualizado' : 'Registro salvo');
      },
    });

    draw();
  },
};
