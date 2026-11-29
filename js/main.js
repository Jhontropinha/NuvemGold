function card(jogo) {
  const el = elemento('article', 'game reveal');
  el.dataset.reveal = 'up';
  const capa = elemento('div', 'cover');
  capa.style.setProperty('--base', jogo.base);
  capa.append(elemento('span', '', jogo.sigla), imagem(jogo));
  const meta = elemento('div', 'metadata');
  meta.append(elemento('span', '', 'Windows · PC'), elemento('span', '', 'Jogo'));
  const btn = elemento('a', 'action', 'Ver detalhes');
  btn.href = paginaJogo(jogo);
  btn.setAttribute('aria-label', `Ver detalhes de ${jogo.nome}`);
  const capaLink = elemento('a'); capaLink.href = paginaJogo(jogo); capaLink.setAttribute('aria-label', jogo.nome); capaLink.append(capa);
  el.append(capaLink, elemento('h3', '', jogo.nome), elemento('p', '', jogo.descricao), meta, btn);
  return el;
}
const porPagina = 36;
let limite = porPagina;
let revealObserver;
function iniciarReveal() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  }
  document.querySelectorAll('.reveal:not(.revealed)').forEach(el => revealObserver.observe(el));
}
function marcarReveals() {
  document.querySelector('.welcome-copy')?.classList.add('reveal');
  document.querySelector('.welcome-copy')?.setAttribute('data-reveal', 'left');
  document.querySelector('.slideshow')?.classList.add('reveal');
  document.querySelector('.slideshow')?.setAttribute('data-reveal', 'right');
  document.querySelector('.station-title')?.classList.add('reveal');
  document.querySelector('footer')?.classList.add('reveal');
  iniciarReveal();
}
function renderizar() {
  const termo = normalizar($('search').value.trim());
  const filtrados = jogos.filter(j => normalizar(`${j.nome} ${j.categoria} ${j.estudio}`).includes(termo));
  $('games').replaceChildren(...filtrados.slice(0, limite).map(card));
  $('more').hidden = filtrados.length <= limite;
  $('empty').hidden = filtrados.length > 0;
  $('game-count').textContent = `${Math.min(limite, filtrados.length)} de ${filtrados.length} jogos encontrados`;
  iniciarReveal();
}
$('search').addEventListener('input', () => { limite = porPagina; renderizar(); });
$('more').addEventListener('click', () => { limite += porPagina; renderizar(); });
const destaque = jogos.slice(0, 5);
let atual = 0;
let pausado = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let trocando = false;
const pontos = destaque.map((j, i) => {
  const btn = elemento('button'); btn.type = 'button';
  btn.setAttribute('aria-label', `Mostrar ${j.nome}`);
  btn.addEventListener('click', () => slide(i));
  $('slide-dots').append(btn); return btn;
});
function trocarConteudo(j) {
  $('slide-art').style.setProperty('--base', j.base);
  $('slide-art').replaceChildren(imagem(j, true), elemento('strong', '', j.nome));
  $('slide-art').href = paginaJogo(j); $('slide-art').setAttribute('aria-label', `Ver detalhes de ${j.nome}`);
}
function slide(i, imediato = false) {
  if (trocando || !destaque[i]) return;
  atual = i; const j = destaque[i];
  pontos.forEach((p, k) => p.setAttribute('aria-current', String(k === i)));
  const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (imediato || reduz || !$('slide-art').children.length) {
    trocarConteudo(j);
    return;
  }
  trocando = true;
  $('slide-art').classList.add('is-changing');
  setTimeout(() => {
    $('slide-art').classList.remove('is-changing');
    $('slide-art').classList.add('is-entering');
    trocarConteudo(j);
    requestAnimationFrame(() => requestAnimationFrame(() => $('slide-art').classList.add('show')));
    setTimeout(() => {
      $('slide-art').classList.remove('is-entering', 'show');
      trocando = false;
    }, 620);
  }, 260);
}
function atualizarPausa() {
  $('pause').textContent = pausado ? '▶' : 'Ⅱ';
  $('pause').setAttribute('aria-label', pausado ? 'Reproduzir carrossel' : 'Pausar carrossel');
}
$('pause').addEventListener('click', () => { pausado = !pausado; atualizarPausa(); });
setInterval(() => { if (!pausado && !document.hidden) slide((atual + 1) % destaque.length); }, 4500);
renderizar(); marcarReveals(); slide(0, true); atualizarPausa();
