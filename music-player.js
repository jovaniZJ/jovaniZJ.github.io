(() => {
  const firstSong = {
    title: '¿Hasta Dónde Te Quiero',
    src: 'musica/¿Hasta Dónde Te Quiero.mp3'
  };
  const randomSongs = [
    { title: 'Debajo de Tu Piel', src: 'musica/Caifanes - Debajo de Tu Piel (Cover Audio).mp3' },
    { title: '008RACCA · Sexto Sentido', src: 'musica/SEXTO SENTIDO - 008RACCA.mp3' },
    { title: 'Me Enamoraste · Daske Gaitán ft. Klibre', src: 'musica/10. Daske Gaitán - Me Enamoraste ft. Klibre.mp3' },
    { title: 'Ella · Gonzalo Genek & A C O', src: 'musica/Ella - Gonzalo Genek & A C O  Audio Original.mp3' },
    { title: 'Ni Fu Ni Fa · Guerreros del Bajo', src: 'musica/Guerreros del Bajo - NI FU NI FA (Videoclip Oficial).mp3' },
    { title: 'Me Llevas al Cielo · Guerreros del Bajo ft. La Torita', src: 'musica/ME LLEVAS AL CIELO - Guerreros del Bajo ft. La Torita (AUDIO OFICIAL).mp3' },
    { title: 'Sábanas 2', src: 'musica/Sábanas 2.mp3' }
  ];

  const allSongs = [firstSong, ...randomSongs];
  const pageName = location.pathname.split('/').pop().toLowerCase();
  const isHomePage = pageName === '' || pageName === 'index.html';
  let previousSongSrc = '';
  try { previousSongSrc = sessionStorage.getItem('zj-last-song') || ''; } catch {}
  function chooseDifferentSong(songs, currentSrc) {
    const choices = songs.filter(song => song.src !== currentSrc);
    return choices[Math.floor(Math.random() * choices.length)] || songs[0];
  }
  const startSong = isHomePage ? firstSong : chooseDifferentSong(allSongs, previousSongSrc);
  let firstRoundRemaining = isHomePage ? [...randomSongs] : [];
  let currentSong = startSong;
  const widget = document.createElement('aside');
  widget.className = 'music-widget';
  widget.innerHTML = `<button class="music-toggle" type="button" aria-label="Reproducir música" aria-pressed="false"><span class="music-toggle-icon" aria-hidden="true">♫</span><span class="music-toggle-label">Play</span></button><audio class="music-audio" preload="metadata"></audio>`;
  document.body.append(widget);

  const toggle = widget.querySelector('.music-toggle');
  const label = widget.querySelector('.music-toggle-label');
  const audio = widget.querySelector('.music-audio');
  audio.src = encodeURI(startSong.src);

  function updateButton(playing) {
    label.textContent = playing ? 'Pausar' : 'Play';
    toggle.setAttribute('aria-label', playing ? 'Pausar música' : 'Reproducir música');
    toggle.setAttribute('aria-pressed', String(playing));
    toggle.querySelector('.music-toggle-icon').textContent = playing ? 'Ⅱ' : '♫';
  }

  function playRandomSong() {
    let nextSong;
    if (firstRoundRemaining.length) {
      const nextIndex = Math.floor(Math.random() * firstRoundRemaining.length);
      nextSong = firstRoundRemaining.splice(nextIndex, 1)[0];
    } else {
      nextSong = chooseDifferentSong(allSongs, currentSong.src);
    }
    currentSong = nextSong;
    audio.src = encodeURI(nextSong.src);
    audio.play().catch(() => updateButton(false));
  }

  toggle.addEventListener('click', () => {
    if (audio.paused) audio.play().catch(() => { label.textContent = 'Toca para escuchar'; });
    else audio.pause();
  });

  audio.addEventListener('play', () => {
    updateButton(true);
    try { sessionStorage.setItem('zj-last-song', currentSong.src); } catch {}
  });
  audio.addEventListener('pause', () => updateButton(false));
  audio.addEventListener('ended', playRandomSong);
})();
