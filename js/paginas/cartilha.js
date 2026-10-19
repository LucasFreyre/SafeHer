'use strict';

const ARTIGOS = [
  {
    id: 'lmp', ic: 'scale', t: 'Lei Maria da Penha', d: 'Conheça os principais pontos da lei e seus direitos.',
    html: `<p>A <b>Lei nº 11.340/2006</b>, conhecida como Lei Maria da Penha, cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher.</p>
      <h3>Quando ela se aplica?</h3>
      <ul>
        <li>Violência dentro de casa (unidade doméstica), inclusive contra quem convive sem vínculo familiar;</li>
        <li>Violência no âmbito da família (pai, irmão, filho, padrasto etc.);</li>
        <li>Em qualquer relação íntima de afeto — namoro, casamento, união estável ou ex-companheiro —, mesmo que não morem juntos;</li>
        <li>Independe da orientação sexual.</li>
      </ul>
      <h3>Medidas protetivas de urgência</h3>
      <p>O juiz pode determinar, por exemplo, o afastamento do agressor do lar, a proibição de se aproximar ou manter contato com a vítima e seus familiares, a suspensão do porte de armas e o pagamento de pensão provisória. O pedido pode ser feito na delegacia, na Defensoria Pública ou no Ministério Público.</p>
      <p>Descumprir uma medida protetiva é crime.</p>
      <h3>Atendimento</h3>
      <p>A lei garante atendimento policial especializado, assistência jurídica gratuita e acompanhamento por equipe multidisciplinar (psicólogos e assistentes sociais).</p>`,
  },
  {
    id: 'tipos', ic: 'shield', t: 'Tipos de Violência', d: 'Entenda as diferentes formas de violência.',
    html: `<p>A Lei Maria da Penha (art. 7º) reconhece cinco formas de violência doméstica e familiar:</p>
      <h3>Física</h3><p>Qualquer conduta que ofenda a integridade ou a saúde do corpo: empurrões, tapas, socos, chutes, estrangulamento, queimaduras.</p>
      <h3>Psicológica</h3><p>Ameaças, humilhações, xingamentos, isolamento de amigos e família, vigilância constante, controle do celular, chantagem, manipulação e qualquer ação que cause dano emocional.</p>
      <h3>Sexual</h3><p>Forçar ou constranger a presenciar, manter ou participar de relação sexual não desejada; impedir o uso de métodos contraceptivos ou forçar gravidez ou aborto.</p>
      <h3>Patrimonial</h3><p>Reter, quebrar ou destruir objetos, documentos, instrumentos de trabalho ou bens; controlar ou tomar o seu dinheiro.</p>
      <h3>Moral</h3><p>Calúnia, difamação ou injúria: espalhar mentiras, expor a vida íntima ou ofender sua reputação.</p>`,
  },
  {
    id: 'direitos', ic: 'user', t: 'Seus Direitos', d: 'O que você pode fazer e onde buscar ajuda.',
    html: `<ul>
        <li>Registrar boletim de ocorrência em <b>qualquer delegacia</b>, não apenas na Delegacia da Mulher;</li>
        <li>Pedir medidas protetivas de urgência, que podem ser concedidas mesmo sem boletim de ocorrência ou processo;</li>
        <li>Ter assistência jurídica gratuita pela Defensoria Pública;</li>
        <li>Receber atendimento no SUS, incluindo, em caso de violência sexual, medicamentos de prevenção de ISTs e contracepção de emergência (procure atendimento o quanto antes, de preferência em até 72 horas);</li>
        <li>Ser informada quando o agressor for preso ou solto;</li>
        <li>Manter o vínculo de emprego por até 6 meses, caso precise se afastar do trabalho por determinação judicial;</li>
        <li>Ser incluída em programas de assistência do governo.</li>
      </ul>
      <h3>Onde buscar ajuda</h3>
      <ul>
        <li><b>190</b> — Polícia Militar (emergência)</li>
        <li><b>180</b> — Central de Atendimento à Mulher (gratuito, 24h, pode ser anônimo)</li>
        <li><b>192</b> — SAMU</li>
        <li><b>100</b> — Disque Direitos Humanos</li>
        <li>Centros de Referência, CRAS/CREAS e Defensoria Pública da sua cidade</li>
      </ul>`,
  },
  { id: 'faq', ic: 'search', t: 'Perguntas Frequentes', d: 'Respostas para as principais dúvidas.', tab: 'faq' },
];

const FAQ = [
  ['Preciso ter provas para denunciar?', 'Não. O seu relato já é suficiente para registrar a ocorrência. Provas como prints, fotos, áudios, laudos médicos, testemunhas e o seu diário ajudam bastante no processo — guarde tudo em um lugar seguro.'],
  ['Posso denunciar de forma anônima?', 'Sim. O Ligue 180 e o Disque 100 aceitam denúncias anônimas. Vizinhos, amigos e familiares também podem denunciar.'],
  ['A lei vale se eu só namoro ou já terminei?', 'Sim. A Lei Maria da Penha vale para qualquer relação íntima de afeto, inclusive namoro e ex-companheiros, mesmo que vocês nunca tenham morado juntos.'],
  ['Consigo medida protetiva sem fazer boletim de ocorrência?', 'Sim. Desde 2023, as medidas protetivas podem ser concedidas independentemente de boletim de ocorrência, inquérito ou processo. Basta o seu relato de risco.'],
  ['Posso retirar a queixa depois?', 'Depende do crime. Em casos de lesão corporal, o processo continua mesmo que a vítima desista. Em crimes como ameaça, a desistência só pode ser feita diante do juiz, em audiência específica.'],
  ['O que é o Sinal Vermelho?', 'É um pedido de ajuda silencioso: mostrar um “X” vermelho desenhado na mão em farmácias, repartições públicas e outros estabelecimentos participantes. O atendente deve acionar a polícia.'],
  ['Como funciona o Ligue 180?', 'É a Central de Atendimento à Mulher. Funciona 24 horas, todos os dias, a ligação é gratuita e você pode falar sem se identificar. A central orienta, encaminha denúncias e informa os serviços da sua região.'],
];

const LEIS = [
  ['Lei nº 11.340/2006', 'Lei Maria da Penha', 'Cria mecanismos para coibir a violência doméstica e familiar contra a mulher e prevê medidas protetivas de urgência.'],
  ['Lei nº 13.104/2015', 'Lei do Feminicídio', 'Reconheceu o feminicídio — assassinato de mulher por razões da condição de sexo feminino. Em 2024, a Lei nº 14.994 o tornou crime autônomo, com pena de 20 a 40 anos.'],
  ['Lei nº 14.188/2021', 'Violência Psicológica e Sinal Vermelho', 'Tornou crime a violência psicológica contra a mulher (art. 147-B do Código Penal) e criou o programa Sinal Vermelho.'],
  ['Lei nº 14.132/2021', 'Crime de Perseguição (Stalking)', 'Tornou crime perseguir alguém repetidamente, ameaçando sua integridade física ou psicológica ou invadindo sua liberdade e privacidade.'],
  ['Lei nº 13.718/2018', 'Importunação Sexual', 'Tornou crime praticar ato libidinoso contra alguém sem consentimento, como em transportes públicos, e a divulgação de cenas de estupro ou de nudez sem autorização.'],
  ['Lei nº 13.772/2018', 'Registro da Intimidade', 'Tornou crime registrar, sem autorização, cenas de nudez ou ato sexual de caráter íntimo e privado.'],
  ['Lei nº 12.737/2012', 'Lei Carolina Dieckmann', 'Tornou crime invadir celulares e computadores para obter, alterar ou divulgar dados e arquivos sem autorização.'],
  ['Lei nº 14.550/2023', 'Medidas Protetivas', 'Garante que medidas protetivas sejam concedidas a partir do depoimento da vítima, sem depender de boletim de ocorrência ou processo.'],
];

PAGES.cartilha = {
  render(el) {
    let tab = 'artigos';
    const draw = () => {
      let body;
      if (tab === 'artigos') {
        body = `<div class="list">${ARTIGOS.map(a => `
          <div class="card row clickable" data-art="${a.id}">
            <span class="ph-ic sm">${icon(a.ic)}</span>
            <div class="grow"><strong>${a.t}</strong><small>${a.d}</small></div>
            ${icon('chevronRight', 'chev')}
          </div>`).join('')}</div>`;
      } else if (tab === 'faq') {
        body = `<div class="list">${FAQ.map(([q, a]) => `
          <details class="card faq"><summary>${q}${icon('chevronRight', 'chev')}</summary><p>${a}</p></details>`).join('')}</div>`;
      } else {
        body = `<div class="list">${LEIS.map(([n, t, d], i) => `
          <div class="card row clickable" data-lei="${i}">
            <span class="ph-ic sm">${icon('scale')}</span>
            <div class="grow"><span class="law-num">${n}</span><strong>${t}</strong></div>
            ${icon('chevronRight', 'chev')}
          </div>`).join('')}</div>`;
      }
      el.innerHTML = pageHeader('bookOpen', 'Cartilha de Direitos',
        'Acesse conteúdos, tire dúvidas e conheça seus direitos, como a Lei Maria da Penha, e os tipos de violência.') + `
        <div class="seg">
          <button data-tab="artigos" class="${tab === 'artigos' ? 'on' : ''}">Artigos</button>
          <button data-tab="faq" class="${tab === 'faq' ? 'on' : ''}">Dúvidas Frequentes</button>
          <button data-tab="leis" class="${tab === 'leis' ? 'on' : ''}">Leis</button>
        </div>${body}
        <p class="note">Conteúdo informativo. Para orientação jurídica, procure a Defensoria Pública.</p>`;

      $$('[data-tab]', el).forEach(b => b.onclick = () => { tab = b.dataset.tab; draw(); });
      $$('[data-art]', el).forEach(c => c.onclick = () => {
        const a = ARTIGOS.find(x => x.id === c.dataset.art);
        if (a.tab) { tab = a.tab; draw(); return; }
        openSheet(`${sheetHead(a.t)}<div class="prose">${a.html}</div>`);
      });
      $$('[data-lei]', el).forEach(c => c.onclick = () => {
        const [n, t, d] = LEIS[c.dataset.lei];
        openSheet(`${sheetHead(t)}<div class="prose"><p class="law-num">${n}</p><p>${d}</p></div>`);
      });
    };
    draw();
  },
};
