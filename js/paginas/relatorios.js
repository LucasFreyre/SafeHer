'use strict';

const INCLUIR = [
  ['diario', 'Relatos do diário (com fotos)'],
  ['plano', 'Plano de segurança'],
  ['contatos', 'Contatos de emergência'],
  ['agenda', 'Datas importantes da agenda'],
];

PAGES.relatorios = {
  render(el) {
    const inc = { diario: true, plano: true, contatos: true, agenda: true };

    el.innerHTML = pageHeader('fileText', 'Relatórios e Evidências',
      'Exporte seu histórico de relatos do diário, plano de segurança e datas importantes em um relatório PDF protegido por senha para uso jurídico ou policial.') + `
      <div class="card">
        <div class="row clickable" id="tog">
          <span class="ph-ic">${icon('fileText')}</span>
          <div class="grow"><strong>Gerar relatório</strong><small id="incl"></small></div>
          ${icon('chevronRight', 'chev')}
        </div>
        <div class="incl-opts" id="opts" hidden></div>
      </div>
      <label class="field mt"><span>Definir senha do PDF</span>
        <div class="pw">
          <input id="pw" class="input" type="password" placeholder="Mínimo de 4 caracteres" autocomplete="new-password">
          <button type="button" class="icon-btn" id="eye" aria-label="Mostrar senha">${icon('eye')}</button>
        </div>
      </label>
      <button class="btn primary block" id="gen">Gerar PDF</button>
      <h3 class="section">Históricos disponíveis</h3>
      <div class="list" id="hist"></div>
      <div class="card info">${icon('lock')}<div><strong>Guarde a senha</strong><small>O PDF só abre com a senha definida. Ela não fica salva no app.</small></div></div>`;

    const pw = $('#pw', el);

    const drawOpts = () => {
      const n = { diario: Store.data.diary.length, contatos: Store.data.contacts.length, agenda: Store.data.events.length, plano: Store.data.plan ? 1 : 0 };
      $('#opts', el).innerHTML = INCLUIR.map(([k, lab]) => `
        <div class="opt clickable" data-inc="${k}">
          <span class="checkbox ${inc[k] ? 'on' : ''}">${icon('check')}</span>
          <div class="grow">${lab}</div><small>${k === 'plano' ? (n.plano ? 'salvo' : 'vazio') : n[k]}</small>
        </div>`).join('');
      $('#incl', el).textContent = 'Inclui: ' + (INCLUIR.filter(([k]) => inc[k]).map(([, l]) => l.split(' (')[0].toLowerCase()).join(', ') || 'nada selecionado');
      $$('[data-inc]', el).forEach(o => o.onclick = () => { inc[o.dataset.inc] = !inc[o.dataset.inc]; drawOpts(); });
    };

    const drawHist = () => {
      const rs = [...Store.data.reports].reverse();
      $('#hist', el).innerHTML = rs.length ? rs.map(r => `
        <div class="card row">
          <span class="ph-ic sm">${icon('fileText')}</span>
          <div class="grow"><strong>${esc(r.name)}</strong><small>Gerado em ${fmtDate(r.createdAt)}</small></div>
          <button class="icon-btn" data-dl="${r.id}" aria-label="Baixar novamente">${icon('download')}</button>
        </div>`).join('') : empty('fileText', 'Nenhum relatório gerado ainda.');
      $$('[data-dl]', el).forEach(b => b.onclick = () => {
        const r = Store.data.reports.find(x => x.id === b.dataset.dl);
        if (pw.value.length < 4) { toast('Defina a senha do PDF para baixar'); pw.focus(); return; }
        if (gerarPDF(pw.value, r.inc)) toast('PDF baixado com os dados atuais');
      });
    };

    $('#tog', el).onclick = () => {
      const o = $('#opts', el);
      o.hidden = !o.hidden;
      $('#tog', el).classList.toggle('open', !o.hidden);
    };
    $('#eye', el).onclick = () => { pw.type = pw.type === 'password' ? 'text' : 'password'; };
    $('#gen', el).onclick = () => {
      if (!Object.values(inc).some(Boolean)) { toast('Selecione o que incluir no relatório'); return; }
      if (pw.value.length < 4) { toast('A senha precisa ter pelo menos 4 caracteres'); pw.focus(); return; }
      if (!gerarPDF(pw.value, inc)) return;
      const now = new Date();
      Store.data.reports.push({ id: uid(), name: `Relatório - ${MESES_LONGOS[now.getMonth()]}/${now.getFullYear()}`, createdAt: isoDate(now), inc: { ...inc } });
      Store.save();
      drawHist();
      toast('PDF gerado com sucesso');
    };

    drawOpts();
    drawHist();
  },
};

function gerarPDF(password, inc) {
  if (!window.jspdf) { toast('Não foi possível carregar o gerador de PDF. Verifique sua conexão.'); return false; }
  try {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({
      unit: 'mm', format: 'a4',
      encryption: { userPassword: password, ownerPassword: password, userPermissions: ['print'] },
    });
    const d = Store.data;
    const W = 210, M = 18, PINK = [242, 100, 140], INK = [47, 35, 40], MUTED = [139, 123, 130];
    let y = 0;

    const ensure = h => { if (y + h > 280) { doc.addPage(); y = 20; } };
    const text = (s, { size = 11, bold = false, color = INK, gap = 1.5 } = {}) => {
      doc.setFont('helvetica', bold ? 'bold' : 'normal');
      doc.setFontSize(size);
      doc.setTextColor(...color);
      const lh = size * 0.45;
      doc.splitTextToSize(String(s), W - 2 * M).forEach(line => { ensure(lh); doc.text(line, M, y); y += lh; });
      y += gap;
    };
    const section = title => {
      ensure(16); y += 4;
      text(title, { size: 14, bold: true, color: PINK, gap: 0 });
      doc.setDrawColor(...PINK); doc.setLineWidth(0.4); doc.line(M, y, W - M, y);
      y += 6;
    };

    // Capa
    doc.setFillColor(...PINK);
    doc.rect(0, 0, W, 34, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold'); doc.setFontSize(18);
    doc.text('Relatório de Evidências', M, 16);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(10);
    const now = new Date();
    doc.text(`Gerado em ${fmtDate(isoDate(now))} às ${pad(now.getHours())}:${pad(now.getMinutes())}${d.name ? ' · ' + d.name : ''}`, M, 25);
    y = 46;
    text('Este documento reúne registros feitos pela usuária no aplicativo SafeHer, organizados em ordem cronológica para apoio a atendimento jurídico ou policial.', { color: MUTED, size: 10 });

    if (inc.diario) {
      section(`Relatos do diário (${d.diary.length})`);
      const list = [...d.diary].sort((a, b) => a.date.localeCompare(b.date));
      if (!list.length) text('Nenhum relato registrado.', { color: MUTED });
      list.forEach((r, i) => {
        ensure(14);
        text(`${i + 1}. ${fmtDateTime(r.date)}`, { size: 10, bold: true, color: PINK, gap: 0.5 });
        text(r.text, { gap: 2 });
        if (r.image) {
          const p = doc.getImageProperties(r.image);
          const w = 80, h = Math.min(100, (w * p.height) / p.width);
          ensure(h + 4);
          doc.addImage(r.image, 'JPEG', M, y, (h * p.width) / p.height, h);
          y += h + 4;
        }
        y += 2;
      });
    }

    if (inc.plano) {
      section('Plano de segurança');
      const p = d.plan;
      if (!p) text('Nenhum plano salvo.', { color: MUTED });
      else {
        const lugar = LUGARES.find(l => l.id === p.place);
        text('Local seguro: ' + (lugar ? lugar.t : '—') + (p.placeDetail ? ' — ' + p.placeDetail : ''));
        text('Itens a levar: ' + (p.docs.length ? p.docs.join('; ') : 'nenhum'));
        const cs = d.contacts.filter(c => p.contacts.includes(c.id)).map(c => `${c.name} (${c.phone})`);
        text('Contatos a avisar: ' + (cs.length ? cs.join('; ') : 'nenhum'));
        if (p.notes) text('Observações: ' + p.notes);
      }
    }

    if (inc.contatos) {
      section('Contatos de emergência');
      if (!d.contacts.length) text('Nenhum contato cadastrado.', { color: MUTED });
      d.contacts.forEach(c => text(`• ${c.name} — ${c.phone}${c.email ? ' — ' + c.email : ''}`, { gap: 0.5 }));
    }

    if (inc.agenda) {
      section('Datas importantes');
      const evs = [...d.events].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
      if (!evs.length) text('Nenhum compromisso na agenda.', { color: MUTED });
      evs.forEach(e => text(`• ${fmtDate(e.date)} ${e.time} — ${e.title}${e.place ? ' (' + e.place + ')' : ''}`, { gap: 0.5 }));
    }

    const pages = doc.getNumberOfPages();
    for (let i = 1; i <= pages; i++) {
      doc.setPage(i);
      doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor(...MUTED);
      doc.text(`SafeHer · Documento confidencial · Página ${i} de ${pages}`, W / 2, 290, { align: 'center' });
    }

    doc.save(`relatorio-safeher-${isoDate()}.pdf`);
    return true;
  } catch (err) {
    console.error(err);
    toast('Erro ao gerar o PDF. Tente novamente.');
    return false;
  }
}
