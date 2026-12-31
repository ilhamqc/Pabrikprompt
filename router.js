let rute = {};

export function daftarRute(r) { rute = r; }

export function go(path, params = {}) {
  const q = new URLSearchParams(params).toString();
  const hash = q ? path + '?' + q : path;
  if (location.hash === hash) { gambar(); return; }
  location.hash = hash;
}

export function gambar() {
  const app = document.getElementById('app');
  if (!app) return;
  let raw = location.hash || '#/';
  if (!raw.startsWith('#')) raw = '#' + raw;
  const potong = raw.indexOf('?');
  const path = potong === -1 ? raw : raw.slice(0, potong);
  const qs = potong === -1 ? '' : raw.slice(potong + 1);
  const params = Object.fromEntries(new URLSearchParams(qs));
  const fn = rute[path] || rute['#/'];
  app.innerHTML = '';
  const node = fn(params);
  if (node) app.appendChild(node);
  window.scrollTo(0, 0);
}
