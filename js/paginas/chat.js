'use strict';

// A conversa fica só na memória: some ao fechar o app, por privacidade.
const chatLog = [];

const OPT_MENU = [
  { l: 'Ver plano de segurança', go: 'plano' },
  { l: 'Ver pontos de apoio', go: 'mapa' },
  { l: 'Falar com um atendente', say: 'Quero falar com um atendente' },
];

const BOT_RULES = [
  {
    re: /(risco|perigo|socorro|ajuda agora|ameac|bateu|bater|agred|machuc|violenc)/,
    text: 'Entendo. Em caso de risco imediato, procure um local seguro e, se possível, entre em contato com alguém de confiança ou com a polícia (190).\n\nPosso te ajudar com um plano de segurança ou te mostrar os pontos de apoio mais próximos. O que você prefere?',
    opts: [{ l: 'Ligar 190', tel: '190' }, ...OPT_MENU],
  },
  {
    re: /(atendente|falar com|pessoa|humano|180)/,
    text: 'Você pode falar com uma atendente pela Central de Atendimento à Mulher — Ligue 180. A ligação é gratuita, funciona 24 horas e você não precisa se identificar.',
    opts: [{ l: 'Ligar 180', tel: '180' }, { l: 'Avisar meus contatos', go: 'contatos' }],
  },
  {
    re: /(plano|fuga|fugir|sair de casa|ir embora)/,
    text: 'Um plano de segurança ajuda você a saber para onde ir, o que levar e quem avisar caso precise sair rapidamente. Vou te guiar passo a passo.',
    opts: [{ l: 'Criar meu plano', go: 'plano' }],
  },
  {
    re: /(denunc|boletim|ocorrencia|registrar|queixa)/,
    text: 'Você pode registrar a ocorrência em qualquer delegacia (de preferência a Delegacia da Mulher), pelo 190 em emergências, ou fazer uma denúncia anônima pelo 180.\n\nVocê não precisa ter provas para denunciar, mas registros do diário, prints e fotos ajudam.',
    opts: [{ l: 'Ver delegacias próximas', go: 'mapa' }, { l: 'Gerar relatório em PDF', go: 'relatorios' }],
  },
  {
    re: /(medida|protetiva|afastar|afastamento)/,
    text: 'Medidas protetivas são ordens do juiz para te proteger, como afastar o agressor de casa ou proibir que ele se aproxime de você. Você pode pedir na delegacia, na Defensoria Pública ou no Ministério Público — mesmo sem boletim de ocorrência.',
    opts: [{ l: 'Saber mais sobre meus direitos', go: 'cartilha' }],
  },
  {
    re: /(direito|lei|maria da penha|tipos)/,
    text: 'Na Cartilha de Direitos você encontra os pontos principais da Lei Maria da Penha, os tipos de violência e respostas para as dúvidas mais comuns.',
    opts: [{ l: 'Abrir cartilha', go: 'cartilha' }],
  },
  {
    re: /(apoio|delegacia|onde|perto|proxim|hospital|ong)/,
    text: 'Posso te mostrar delegacias, centros de referência, ONGs e hospitais perto de você.',
    opts: [{ l: 'Abrir mapa de apoio', go: 'mapa' }],
  },
  {
    re: /(triste|sozinha|ansios|medo|chor|cansada|deprimid|mal)/,
    text: 'Sinto muito que você esteja passando por isso. O que você sente é válido, e você não está sozinha. 💗\n\nSe precisar conversar, o CVV atende pelo 188, 24 horas e de graça. Cuidar de você também é importante.',
    opts: [{ l: 'Ligar 188 (CVV)', tel: '188' }, { l: 'Ver meu autocuidado', go: 'autocuidado' }],
  },
  {
    re: /(obrigad|valeu)/,
    text: 'Eu que agradeço por confiar em mim. Estou aqui sempre que precisar. 💗',
  },
  {
    re: /^(oi|ola|bom dia|boa tarde|boa noite|e ai|hey)/,
    text: 'Olá! Como posso te ajudar agora?',
    opts: OPT_MENU,
  },
];

function botReply(text) {
  const t = norm(text);
  const rule = BOT_RULES.find(r => r.re.test(t));
  if (rule) return { from: 'bot', text: rule.text, opts: rule.opts };
  return {
    from: 'bot',
    text: 'Obrigada por me contar. Não tenho certeza se entendi direito, mas posso te ajudar com estes assuntos:',
    opts: [{ l: 'Estou em situação de risco', say: 'Estou em situação de risco' }, { l: 'Como denunciar?', say: 'Como denunciar?' }, { l: 'O que é medida protetiva?', say: 'O que é medida protetiva?' }, ...OPT_MENU],
  };
}

PAGES.chat = {
  render(el) {
    if (!chatLog.length) {
      chatLog.push({ from: 'bot', text: 'Olá! Eu sou a assistente do SafeHer. Tudo o que você escrever aqui fica só neste aparelho e é apagado ao fechar o app.', opts: [
        { l: 'Quero saber o que fazer em uma situação de risco', say: 'Quero saber o que fazer em uma situação de risco.' },
        { l: 'Como denunciar?', say: 'Como denunciar?' },
        { l: 'Estou me sentindo sozinha', say: 'Estou me sentindo sozinha' },
      ] });
    }
    el.innerHTML = pageHeader('message', 'Chat de Apoio',
      'Estou aqui para te ouvir e te orientar. Se precisar, pode me contar o que está acontecendo. Você não está sozinha.') + `
      <div class="chat-log" id="log" aria-live="polite"></div>
      <form class="chat-input" id="f">
        <input id="m" placeholder="Digite sua mensagem..." autocomplete="off" maxlength="500">
        <button class="send" aria-label="Enviar">${icon('send')}</button>
      </form>`;

    const log = $('#log', el);
    let typing = false;

    const draw = () => {
      log.innerHTML = chatLog.map((m, i) => {
        const bubble = `<div class="msg ${m.from}">${m.from === 'bot' ? `<span class="bot-av">${icon('message')}</span>` : ''}<div class="bubble">${esc(m.text).replace(/\n/g, '<br>')}</div></div>`;
        const last = i === chatLog.length - 1;
        const opts = last && m.opts ? `<div class="chat-opts">${m.opts.map((o, j) =>
          o.tel ? `<a class="btn primary" href="tel:${o.tel}">${o.l}</a>`
            : o.go ? `<button class="btn primary" data-go="${o.go}">${o.l}</button>`
              : `<button class="btn primary" data-say="${j}">${o.l}</button>`).join('')}</div>` : '';
        return bubble + opts;
      }).join('') + (typing ? `<div class="msg bot"><span class="bot-av">${icon('message')}</span><div class="bubble typing"><span></span><span></span><span></span></div></div>` : '');
      log.scrollTop = log.scrollHeight;
      $$('[data-say]', log).forEach(b => b.onclick = () => send(chatLog[chatLog.length - 1].opts[b.dataset.say].say));
    };

    const send = text => {
      if (!text || typing) return;
      chatLog.push({ from: 'user', text });
      typing = true;
      draw();
      setTimeout(() => {
        typing = false;
        chatLog.push(botReply(text));
        draw();
      }, 700 + Math.random() * 500);
    };

    $('#f', el).onsubmit = e => {
      e.preventDefault();
      const inp = $('#m', el);
      send(inp.value.trim());
      inp.value = '';
    };
    draw();
  },
};
