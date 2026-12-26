(() => {
  const bar = document.querySelector('.mobile-shopping');
  const hero = document.querySelector('#cinematic, .cutter-page .hero');
  const order = document.querySelector('#commander, #order');
  if (!bar || !hero || !order || !('IntersectionObserver' in window)) return;

  function updateBar() {
    const afterHero = hero.getBoundingClientRect().bottom <= 0;
    const beforeOrder = order.getBoundingClientRect().top >= window.innerHeight;
    bar.hidden = !(afterHero && beforeOrder);
  }

  const observer = new IntersectionObserver(updateBar);
  observer.observe(hero);
  observer.observe(order);
  window.addEventListener('resize', updateBar);
  updateBar();
})();
