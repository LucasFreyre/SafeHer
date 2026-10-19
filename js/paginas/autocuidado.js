'use strict';

PAGES.autocuidado = {
  render(el) {
    const d = Store.data;

    // Tarefas diárias recomeçam a cada dia; as semanais, a cada segunda-feira.
    if (d.tasksDay !== isoDate()) {
      d.tasks.filter(t => t.scope === 'hoje').forEach(t => { t.done = false; if (t.target) t.count = 0; });
      d.tasksDay = isoDate();
    }
    if (d.tasksWeek !== weekKey()) {
      d.tasks.filter(t => t.scope === 'semana').forEach(t => { t.done = false; });
      d.tasksWeek = weekKey();
    }
    Store.save();

    let tab = 'hoje';
    const draw = () => {
      const list = d.tasks.filter(t => tab === 'todas' || t.scope === tab);
      const done = list.filter(t => t.done).length;
      el.innerHTML = pageHeader('checkCircle', 'Meu Autocuidado',
        'Pequenas tarefas diárias fazem uma grande diferença. Cuide de você!') + `
        <button class="btn primary block" id="add">${icon('plus')} Nova tarefa</button>
        <div class="seg mt">
          <button data-tab="hoje" class="${tab === 'hoje' ? 'on' : ''}">Hoje</button>
          <button data-tab="semana" class="${tab === 'semana' ? 'on' : ''}">Esta semana</button>
          <button data-tab="todas" class="${tab === 'todas' ? 'on' : ''}">Todas</button>
        </div>
        ${list.length ? `
        <div class="card">
          <small>${done === list.length ? 'Tudo feito! Você está cuidando muito bem de você. 💗' : `Você concluiu ${done} de ${list.length} tarefas`}</small>
          <div class="progress"><span style="width:${(done / list.length) * 100}%"></span></div>
        </div>
        <div class="list mt">${list.map(t => `
          <div class="card row task ${t.done ? 'done' : ''}">
            <button class="checkbox ${t.done ? 'on' : ''}" data-chk="${t.id}" aria-label="Marcar ${esc(t.title)}">${icon('check')}</button>
            <div class="grow"><strong>${esc(t.title)}</strong><small>${t.target ? `${t.count}/${t.target} copos` : esc(t.sub)}${tab === 'todas' ? ` · ${t.scope === 'hoje' ? 'diária' : 'semanal'}` : ''}</small></div>
            ${t.target ? `<button class="btn soft sm" data-cup="${t.id}">+1 copo</button>` : ''}
            <button class="icon-btn faint" data-del="${t.id}" aria-label="Excluir">${icon('trash')}</button>
          </div>`).join('')}</div>` : empty('checkCircle', 'Nenhuma tarefa aqui. Que tal criar uma?')}`;

      const find = id => d.tasks.find(t => t.id === id);
      const celebrate = () => {
        const today = d.tasks.filter(t => t.scope === 'hoje');
        if (today.length && today.every(t => t.done)) toast('Parabéns! Você concluiu todas as tarefas de hoje 💗');
      };
      $$('[data-tab]', el).forEach(b => b.onclick = () => { tab = b.dataset.tab; draw(); });
      $$('[data-chk]', el).forEach(b => b.onclick = () => {
        const t = find(b.dataset.chk);
        t.done = !t.done;
        Store.save(); draw();
        if (t.done) celebrate();
      });
      $$('[data-cup]', el).forEach(b => b.onclick = () => {
        const t = find(b.dataset.cup);
        t.count = Math.min(t.target, t.count + 1);
        if (t.count >= t.target) t.done = true;
        Store.save(); draw();
        if (t.done) celebrate();
      });
      $$('[data-del]', el).forEach(b => b.onclick = () => {
        d.tasks = d.tasks.filter(t => t.id !== b.dataset.del);
        Store.save(); draw(); toast('Tarefa excluída');
      });
      $('#add', el).onclick = () => formSheet({
        title: 'Nova tarefa',
        values: { scope: tab === 'semana' ? 'semana' : 'hoje' },
        fields: [
          { name: 'title', label: 'Tarefa', placeholder: 'Ex.: Meditar, alongar, tomar sol', required: true, maxlength: 50 },
          { name: 'sub', label: 'Detalhe (opcional)', placeholder: 'Ex.: 10 min, 08:00' },
          { name: 'scope', label: 'Frequência', type: 'select', options: [['hoje', 'Diária'], ['semana', 'Semanal']] },
        ],
        onSave: v => {
          d.tasks.push({ id: uid(), title: v.title, sub: v.sub, scope: v.scope, done: false });
          Store.save(); draw(); toast('Tarefa criada');
        },
      });
    };
    draw();
  },
};
