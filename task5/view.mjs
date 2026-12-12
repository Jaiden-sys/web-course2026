export function createSimonView() {
  const state = {
    bind({ onPad, onStart, onHide }) {
      state.pads.forEach((pad, index) => pad.addEventListener('click', () => onPad(index)));
      state.start.addEventListener('click', onStart);
      window.addEventListener('pagehide', onHide);
    },
    render(model, message) {
      state.pads.forEach((pad) => {
        pad.disabled = model.phase !== 'input';
      });
      state.level.textContent = `Уровень: ${model.sequence.length}`;
      if (message) state.status.textContent = message;
    },
    highlight(index, active) {
      state.pads[index].classList.toggle('active', active);
    },
    clearHighlights() {
      state.pads.forEach((pad) => pad.classList.remove('active'));
    },
    tone(index) {
      if (!state.sound.checked) return;
      try {
        state.audio ??= new AudioContext();
        if (state.audio.state === 'suspended') state.audio.resume().catch(() => {});
        const oscillator = state.audio.createOscillator();
        const gain = state.audio.createGain();
        oscillator.frequency.value = [261.63, 329.63, 392, 523.25][index];
        gain.gain.setValueAtTime(0.07, state.audio.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, state.audio.currentTime + 0.25);
        oscillator.connect(gain);
        gain.connect(state.audio.destination);
        oscillator.start();
        oscillator.stop(state.audio.currentTime + 0.25);
      } catch {
        /* Отсутствие аудио не мешает игре. */
      }
    },
  };
  state.pads = [...document.querySelectorAll('[data-pad]')];
  state.status = document.querySelector('#status');
  state.level = document.querySelector('#level');
  state.start = document.querySelector('#start');
  state.sound = document.querySelector('#sound');
  state.audio = null;
  return state;
}
