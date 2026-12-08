/* Entrada pontual; conteúdo permanece legível se JS/observadores não estiverem disponíveis. */
(() => {
  if (!('IntersectionObserver' in window) || !('MutationObserver' in window) || !Element.prototype.animate) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const seen = new WeakSet();
  const running = new Map();
  const selector = '[data-reveal]';
  const cancel = el => { const a = running.get(el); if (a) { a.cancel(); running.delete(el); } };
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const el = entry.target;
      if (!entry.isIntersecting || entry.intersectionRatio <= 0) continue;
      observer.unobserve(el);
      if (seen.has(el)) continue;
      seen.add(el);
      if (motion.matches || !el.isConnected || el.contains(document.activeElement) || el.closest('[inert],dialog,.paper,.print-only,.cl-story')) continue;
      // A transição de rota já anima a primeira área da página; não empilhar efeitos.
      if (document.documentElement.dataset.clRouteMotion === 'native' && el.closest('main')) continue;
      const animation = el.animate([
        { opacity: .12, translate: '0 16px', filter: 'blur(4px)' },
        { opacity: 1, translate: '0 0', filter: 'none' }
      ], { duration: 520, easing: 'cubic-bezier(.22,.78,.22,1)', fill: 'none' });
      running.set(el, animation);
      animation.finished.then(() => { if (running.get(el) === animation) running.delete(el); }, () => { if (running.get(el) === animation) running.delete(el); });
    }
  }, { threshold: 0 });
  function targets(node, action) {
    if (!(node instanceof Element)) return;
    if (node.matches(selector)) action(node);
    node.querySelectorAll(selector).forEach(action);
  }
  const register = el => { if (!seen.has(el)) observer.observe(el); };
  const remove = el => { if (!el.isConnected) { observer.unobserve(el); cancel(el); } };
  const changes = new MutationObserver(records => {
    for (const record of records) {
      record.removedNodes.forEach(node => targets(node, remove));
      record.addedNodes.forEach(node => targets(node, register));
    }
  });
  function scan() { document.querySelectorAll(selector).forEach(register); }
  function sync() {
    if (motion.matches) { observer.disconnect(); changes.disconnect(); for (const el of running.keys()) cancel(el); }
    else { scan(); changes.observe(document.body, { childList: true, subtree: true }); }
  }
  document.addEventListener('focusin', e => { for (const el of running.keys()) if (el.contains(e.target)) cancel(el); });
  addEventListener('beforeprint', () => { for (const el of running.keys()) cancel(el); });
  motion.addEventListener('change', sync);
  sync();
})();
