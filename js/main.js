'use strict';

Store.load();

document.addEventListener('click', e => {
  if (e.target.closest('[data-back]')) { back(); return; }
  const g = e.target.closest('[data-go]');
  if (g) { e.preventDefault(); go(g.dataset.go); }
});

window.addEventListener('hashchange', router);
router();

// Se o modo disfarce estiver ativo, o app já abre camuflado.
const disguise = Store.data.disguise;
if (disguise.active && disguise.theme !== 'padrao') showCover();
