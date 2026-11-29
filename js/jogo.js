const jogo = jogos.find(item => item.id === new URLSearchParams(location.search).get('id'));
if (!jogo) {
  $('not-found').hidden = false;
} else {
  document.title = `${jogo.nome} — NuvemGold`;
  $('game-detail').hidden = false;
  $('detail-title').textContent = jogo.nome;
  $('detail-banner').style.setProperty('--base', jogo.base);
  $('detail-banner').prepend(imagem(jogo, true));
  $('detail-cover').style.setProperty('--base', jogo.base);
  $('detail-cover').append(elemento('span', '', jogo.sigla || jogo.nome), imagem(jogo));
  $('detail-studio').textContent = jogo.estudio || 'Não informada';
  $('detail-size').textContent = jogo.tamanho || 'Não informado';
  $('detail-description').textContent = jogo.descricao || 'Descrição ainda não cadastrada.';
  $('requirements-min').textContent = jogo.requisitosMinimos || 'Não informados.';
  $('requirements-rec').textContent = jogo.requisitosRecomendados || 'Não informados.';
  for (const item of jogo.galeria || []) {
    const url = urlWeb(item);
    if (!url) continue;
    const img = new Image(); img.src = url; img.alt = `Captura de ${jogo.nome}`; img.loading = 'lazy';
    $('gallery').append(img);
  }
  $('gallery-panel').hidden = !$('gallery').childElementCount;
  // Somente links de distribuição autorizada devem ser cadastrados no catálogo.
  for (const item of jogo.downloads || []) {
    const url = urlWeb(item.url) || (typeof item.url === 'string' && /^magnet:\?xt=urn:btih:(?:[a-f0-9]{40}|[a-z2-7]{32})(?:&|$)/i.test(item.url) ? item.url : null);
    if (!url) continue;
    const link = elemento('a', 'action', item.nome || 'Download');
    link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    $('download-links').append(link);
  }
  $('download-empty').hidden = !!$('download-links').childElementCount;
}
