const soundtrack = document.querySelector('#soundtrack');
const player = document.querySelector('#player');
const transport = document.querySelector('#transport');
const status = document.querySelector('#track-status');

function updatePlayer(message) {
  const playing = !soundtrack.paused && !soundtrack.error;
  player.dataset.playing = String(playing);
  transport.setAttribute('aria-label', playing ? 'Pause soundtrack' : 'Play soundtrack');
  status.textContent = message ?? (playing ? 'Playing on loop' : 'Paused');
}

async function playSoundtrack() {
  try {
    await soundtrack.play();
  } catch (error) {
    if (error.name === 'NotAllowedError' && soundtrack.paused) {
      updatePlayer('Tap anywhere for sound');
    } else if (error.name !== 'AbortError' && error.name !== 'NotAllowedError') {
      updatePlayer('Audio unavailable');
    }
  }
}

function startOnPageClick(event) {
  if (event.isTrusted && !transport.contains(event.target) && soundtrack.paused) {
    void playSoundtrack();
  }
}

soundtrack.addEventListener('playing', () => {
  document.removeEventListener('click', startOnPageClick);
  updatePlayer();
});
soundtrack.addEventListener('pause', () => updatePlayer());
soundtrack.addEventListener('error', () => {
  document.removeEventListener('click', startOnPageClick);
  updatePlayer('Audio unavailable');
});

transport.addEventListener('click', () => {
  if (soundtrack.paused) {
    void playSoundtrack();
  } else {
    document.removeEventListener('click', startOnPageClick);
    soundtrack.pause();
  }
});

document.addEventListener('click', startOnPageClick);
soundtrack.controls = false;
player.hidden = false;
void playSoundtrack();
