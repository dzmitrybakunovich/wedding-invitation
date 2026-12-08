(() => {
  const card = document.querySelector('.card');
  const trigger = document.querySelector('.wheat-intro');
  if (!card || !trigger) return;
  trigger.addEventListener('click', () => {
    if (card.classList.contains('is-open')) return;
    card.classList.add('is-open');
    trigger.classList.add('is-open');
    trigger.disabled = true;
    trigger.setAttribute('aria-label', 'Приглашение открыто');
    trigger.setAttribute('aria-expanded', 'true');
    trigger.removeAttribute('title');
  }, { once: true });
})();
