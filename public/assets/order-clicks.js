(() => {
  if (window.mustahrOrderClicks || /^\/(dashboard|api)(\/|$)/.test(location.pathname)) return;
  window.mustahrOrderClicks = true;
  let recent;

  function currentProduct() {
    const path = location.pathname;
    for (const id of ['bc-touch-mykhmariya', 'bc-touch-coffret', 'bc-touch-hammam', 'vegetable-cutter']) {
      if (path.includes(id)) return id;
    }
    if (['/store.html', '/store', '/charger'].includes(path)) return 'car-charger';
    if (path.startsWith('/products/')) return decodeURIComponent(path.split('/')[2]);
  }

  document.addEventListener('click', event => {
    const target = event.target.closest?.('a,button');
    if (!target || target.disabled || !window.crypto?.randomUUID) return;
    const productId = currentProduct();
    if (!productId) return;
    const href = target.getAttribute('href') || '';
    const whatsapp = target.matches('.quote-link') && href.startsWith('https://wa.me/');
    const order = ['#product-order', '#order', '#commander', '#commande'].includes(href) ||
      target.matches('form button[type=submit],form button:not([type])');
    if (!whatsapp && !order) return;

    const channel = whatsapp ? 'whatsapp' : 'order-form';
    const key = productId + ':' + channel;
    const now = Date.now();
    const duplicate = recent?.key === key && now - recent.time < 1200;
    const id = duplicate ? recent.id : crypto.randomUUID();
    const attribution = window.mustahrAttribution?.() || {};
    if (whatsapp) {
      const url = new URL(href);
      const message = (url.searchParams.get('text') || '').replace(/\nWA-[a-f0-9]{16}$/i, '');
      if (Object.keys(attribution).length) {
        url.searchParams.set('text', message + '\nWA-' + id.replace(/-/g, '').slice(0, 16));
        target.href = url.toString();
      }
    }
    if (duplicate) return;
    recent = {key, time: now, id};
    fetch('/api/order-clicks', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({id, productId, channel, page: location.pathname, language: document.documentElement.lang, attribution}),
      keepalive: true
    }).catch(() => {});
  }, true);
})();
