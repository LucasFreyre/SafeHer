'use strict';

PAGES.agenda = {
  render(el) {
    const d = Store.data;
    let tab = 'prox';
    const t0 = new Date();
    let month = new Date(t0.getFullYear(), t0.getMonth(), 1);
    let selDay = isoDate();

    const byDate = (a, b) => (a.date + a.time).localeCompare(b.date + b.time);
    const evRow = (e, past) => {
      const dt = parseDate(e.date);
      return `
        <div class="card row clickable ${past ? 'past' : ''}" data-ev="${e.id}">
          <div class="datebox"><b>${pad(dt.getDate())}</b><small>${MESES[dt.getMonth()]}</small></div>
          <div class="grow"><strong>${esc(e.title)}</strong><small>${esc(e.time)}${e.place ? ' · ' + esc(e.place) : ''}</small></div>
          ${icon('chevronRight', 'chev')}
        </div>`;
    };

    const calendar = () => {
      const y = month.getFullYear(), m = month.getMonth();
      const first = new Date(y, m, 1).getDay();
      const total = new Date(y, m + 1, 0).getDate();
      const withEv = new Set(d.events.map(e => e.date));
      let cells = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(w => `<span class="wd">${w}</span>`).join('');
      cells += '<span></span>'.repeat(first);
      for (let day = 1; day <= total; day++) {
        const iso = `${y}-${pad(m + 1)}-${pad(day)}`;
        cells += `<button class="cal-day ${iso === isoDate() ? 'today' : ''} ${iso === selDay ? 'sel' : ''} ${withEv.has(iso) ? 'has' : ''}" data-day="${iso}">${day}</button>`;
      }
      const dayEvs = d.events.filter(e => e.date === selDay).sort(byDate);
      return `
        <div class="card">
          <div class="cal-head">
            <button class="icon-btn" id="pm" aria-label="Mês anterior">${icon('chevronLeft')}</button>
            <strong>${MESES_LONGOS[m]} ${y}</strong>
            <button class="icon-btn" id="nm" aria-label="Próximo mês">${icon('chevronRight')}</button>
          </div>
          <div class="cal-grid">${cells}</div>
        </div>
        <h3 class="section">${fmtDate(selDay)}</h3>
        ${dayEvs.length ? `<div class="list">${dayEvs.map(e => evRow(e, e.date < isoDate())).join('')}</div>` : `<p class="empty">Nenhum evento neste dia.</p>`}`;
    };

    const draw = () => {
      const up = d.events.filter(e => e.date >= isoDate()).sort(byDate);
      const past = d.events.filter(e => e.date < isoDate()).sort(byDate).reverse();
      el.innerHTML = pageHeader('calendar', 'Minha Agenda',
        'Agende datas importantes e visualize seus próximos eventos.') + `
        <button class="btn primary block" id="add">${icon('plus')} Agendar evento</button>
        <div class="seg mt">
          <button data-tab="prox" class="${tab === 'prox' ? 'on' : ''}">Próximos</button>
          <button data-tab="cal" class="${tab === 'cal' ? 'on' : ''}">Calendário</button>
        </div>
        ${tab === 'prox' ? `
          ${up.length ? `<div class="list">${up.map(e => evRow(e)).join('')}</div>` : empty('calendar', 'Nenhum evento agendado.')}
          ${past.length ? `<h3 class="section">Anteriores</h3><div class="list">${past.map(e => evRow(e, true)).join('')}</div>` : ''}`
        : calendar()}`;

      $$('[data-tab]', el).forEach(b => b.onclick = () => { tab = b.dataset.tab; draw(); });
      $$('[data-ev]', el).forEach(c => c.onclick = () => view(d.events.find(e => e.id === c.dataset.ev)));
      $$('[data-day]', el).forEach(b => b.onclick = () => { selDay = b.dataset.day; draw(); });
      if ($('#pm', el)) {
        $('#pm', el).onclick = () => { month = new Date(month.getFullYear(), month.getMonth() - 1, 1); draw(); };
        $('#nm', el).onclick = () => { month = new Date(month.getFullYear(), month.getMonth() + 1, 1); draw(); };
      }
      $('#add', el).onclick = () => edit();
    };

    const view = e => {
      const full = parseDate(e.date).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
      openSheet(`${sheetHead(esc(e.title))}
        <div class="list">
          <div class="row">${icon('calendar', 'chev')}<span class="muted" style="font-size:13px">${full}</span></div>
          <div class="row">${icon('clock', 'chev')}<span class="muted" style="font-size:13px">${esc(e.time)}</span></div>
          ${e.place ? `<div class="row">${icon('mapPin', 'chev')}<span class="muted" style="font-size:13px">${esc(e.place)}</span></div>` : ''}
        </div>
        <div class="btn-row">
          <button class="btn ghost" id="ed">${icon('pencil')} Editar</button>
          <button class="btn danger" id="del">${icon('trash')} Excluir</button>
        </div>`, sh => {
        $('#ed', sh).onclick = () => edit(e);
        $('#del', sh).onclick = () => confirmSheet('Excluir evento?', `“${esc(e.title)}” será removido da agenda.`, () => {
          d.events = d.events.filter(x => x.id !== e.id);
          Store.save(); draw(); toast('Evento excluído');
        });
      });
    };

    const edit = e => formSheet({
      title: e ? 'Editar evento' : 'Novo evento',
      values: e || { date: tab === 'cal' ? selDay : isoDate(), time: '09:00' },
      fields: [
        { name: 'title', label: 'Título', placeholder: 'Ex.: Consulta médica, audiência', required: true, maxlength: 50 },
        { name: 'date', label: 'Data', type: 'date', required: true },
        { name: 'time', label: 'Horário', type: 'time', required: true },
        { name: 'place', label: 'Local (opcional)', placeholder: 'Ex.: UBS Centro, Online' },
      ],
      onSave: v => {
        if (e) Object.assign(e, v);
        else d.events.push({ id: uid(), ...v });
        Store.save(); draw();
        toast(e ? 'Evento atualizado' : 'Evento agendado');
      },
    });

    draw();
  },
};
