/* One visible YouTube iframe throughout the quiz. */
(() => {
  'use strict';
  const media = window.ProjectMedia;
  const $ = id => document.getElementById(id);
  const select = $('soundtrackSelect');
  const introSelect = $('introSoundtrackSelect');
  const intro = $('soundtrackDialog');
  const youtubePanel = $('youtubePanel');
  const youtubeFrame = $('youtubeFrame');
  const youtubeConsent = $('youtubeConsent');
  const artwork = $('quizArtwork');
  let youtubeAllowed = false;
  let youtubeIframe = null;
  let youtubeVideo = null;
  let current = 'none';
  let onStart = null;
  const byId = id => media.tracks.find(track => track.id === id);

  function setBackground(track) {
    const url = track && new URL(media.backgrounds[track.id], document.baseURI).href;
    const previous = document.body.dataset.soundtrack;
    document.body.dataset.soundtrack = track?.id || 'none';
    document.body.classList.toggle('has-track-background', Boolean(url));
    if (url) document.body.style.setProperty('--track-image', `url("${url}")`);
    else document.body.style.removeProperty('--track-image');
    if (previous !== document.body.dataset.soundtrack) {
      for (const layer of document.querySelectorAll('.ambient-art, .finale__art')) {
        layer.classList.remove('track-reveal');
        void layer.offsetWidth;
        if (url) layer.classList.add('track-reveal');
      }
    }
  }
  function disconnectYouTube() {
    youtubeIframe?.remove();
    youtubeIframe = null;
    youtubeVideo = null;
    youtubeConsent.hidden = false;
    $('unloadYouTube').hidden = true;
  }
  function showYouTube(track, autoplay = true) {
    $('youtubeTitle').textContent = track.title;
    $('youtubeArtist').textContent = track.artist + (track.id === 'attack-on-titan' ? ' · Official Live' : '');
    $('youtubeLink').href = 'https://www.youtube.com/watch?v=' + track.youtubeId;
    if (!youtubeAllowed || youtubePanel.hidden || intro.open) return;
    if (youtubeVideo === track.youtubeId && youtubeIframe) return;
    disconnectYouTube();
    const frame = document.createElement('iframe');
    frame.title = track.artist + ' – ' + track.title + ' (YouTube)';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    const params = new URLSearchParams({autoplay: autoplay ? '1' : '0', controls:'1', loop:'1', playlist:track.youtubeId, playsinline:'1', rel:'0', hl:'de'});
    frame.src = 'https://www.youtube-nocookie.com/embed/' + track.youtubeId + '?' + params;
    youtubeConsent.hidden = true;
    youtubeFrame.append(frame);
    youtubeIframe = frame;
    youtubeVideo = track.youtubeId;
    $('unloadYouTube').hidden = false;
  }
  $('loadYouTube').addEventListener('click', () => {
    youtubeAllowed = true;
    const track = byId(current);
    if (track) showYouTube(track);
  });
  $('unloadYouTube').addEventListener('click', () => {
    youtubeAllowed = false;
    disconnectYouTube();
  });

  function selectTrack(id) {
    const track = byId(id);
    current = track?.id || 'none';
    select.value = introSelect.value = current;
    youtubePanel.hidden = !track;
    document.body.classList.toggle('has-youtube-player', Boolean(track));
    setBackground(track);
    if (track) showYouTube(track);
    else disconnectYouTube();
  }
  function buildOptions(control) {
    control.replaceChildren(new Option('Ohne Musik', 'none'));
    for (const track of media.tracks) control.add(new Option(`${track.artist} – ${track.title}`, track.id));
    control.value = current;
    control.disabled = false;
  }
  function makeCards() {
    for (const track of media.tracks) {
      const card = document.createElement('article');
      card.className = 'soundtrack-card';
      card.dataset.track = track.id;
      const cover = document.createElement('div');
      cover.className = 'soundtrack-card__cover';
      cover.setAttribute('aria-hidden','true');
      const info = document.createElement('div');
      const mood = document.createElement('p'); mood.className = 'soundtrack-card__mood'; mood.textContent = track.mood;
      const title = document.createElement('h3'); title.textContent = track.title;
      const artist = document.createElement('p'); artist.className = 'soundtrack-card__artist'; artist.textContent = track.artist;
      if (track.subtitle) artist.textContent += ` · ${track.subtitle}`;
      const meta = document.createElement('p'); meta.className = 'soundtrack-card__meta'; meta.textContent = `${track.genre} / ${track.languages}`;
      const status = document.createElement('p'); status.className = 'soundtrack-card__status';
      info.append(mood, title, artist, meta, status);
      card.append(cover,info);
      $('soundtrackCards').insertBefore(card, $('silentCard'));
      cover.style.backgroundImage = `url("${media.backgrounds[track.id]}")`;
      status.textContent = "Online über YouTube verfügbar";
      status.dataset.available = "true";
    }
  }

  function randomArtwork() {
    const item = media.motifs[Math.floor(Math.random() * media.motifs.length)];
    artwork.src = item.url;
    artwork.alt = item.label;
    artwork.classList.add('is-object');
    artwork.classList.remove('is-revealed');
    void artwork.offsetWidth;
    artwork.classList.add('is-revealed');
  }
  function openIntro(callback) {
    if (current !== 'none') { callback(); return; }
    onStart = callback;
    introSelect.value = current;
    if (!intro.open) intro.showModal();
  }
  select.addEventListener('change', () => selectTrack(select.value));
  $('confirmSoundtrack').addEventListener('click', () => {
    const choice = introSelect.value;
    intro.close();
    selectTrack(choice);
    const callback = onStart; onStart = null; callback?.();
  });
  $('cancelSoundtrack').addEventListener('click', () => intro.close());
  makeCards();
  buildOptions(select);
  buildOptions(introSelect);
  window.Soundtrack = Object.freeze({openIntro, randomArtwork, ready:true});
})();
