const $ = id => document.getElementById(id);
const normalizar = texto => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function elemento(tag, classe, texto) {
  const el = document.createElement(tag);
  if (classe) el.className = classe;
  if (texto) el.textContent = texto;
  return el;
}
function imagem(jogo, banner = false) {
  const img = new Image();
  img.alt = '';
  if (!banner) img.loading = 'lazy';
  img.addEventListener('error', () => img.remove(), { once: true });
  const personalizada = urlWeb(banner ? jogo.banner : jogo.capa);
  img.src = personalizada || (jogo.steam ? `https://cdn.cloudflare.steamstatic.com/steam/apps/${jogo.steam}/${banner ? 'header.jpg' : 'library_600x900.jpg'}` : `https://raw.githubusercontent.com/slayerkk/NuvemAzul/master/gameimg/${encodeURIComponent(jogo.imagem)}`);
  return img;
}
function paginaJogo(jogo) { return 'jogo.html?id=' + encodeURIComponent(jogo.id); }
function urlWeb(valor) {
  if (typeof valor !== 'string' || !valor.trim()) return null;
  try { const u = new URL(valor); return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : null; } catch { return null; }
}
$('search-toggle')?.addEventListener('click', () => {
  const aberto = $('search-box').hidden;
  $('search-box').hidden = !aberto;
  $('search-toggle').setAttribute('aria-expanded', String(aberto));
  if (aberto) $('search').focus();
  else { $('search').value = ''; $('search').dispatchEvent(new Event('input')); }
});
$('menu').addEventListener('click', () => {
  const aberto = $('nav-links').classList.toggle('open');
  $('menu').setAttribute('aria-expanded', String(aberto));
});
$('nav-links').querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  $('nav-links').classList.remove('open'); $('menu').setAttribute('aria-expanded', 'false');
}));
function tema(claro) {
  document.body.classList.toggle('light', claro);
  $('theme').setAttribute('aria-pressed', String(claro));
  try { localStorage.setItem('nuvemgold-theme', claro ? 'light' : 'dark'); } catch { }
}
$('theme').addEventListener('click', () => tema(!document.body.classList.contains('light')));
try { tema(localStorage.getItem('nuvemgold-theme') === 'light'); } catch { }
