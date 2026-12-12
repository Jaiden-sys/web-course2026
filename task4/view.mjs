export function createBullsAndCowsView() {
  const state = {
    bind({ onGuess, onRestart }) {
      state.form.addEventListener('submit', (event) => {
        event.preventDefault();
        onGuess(state.input.value);
      });
      state.restart.addEventListener('click', onRestart);
    },
    render({ attempts, won }) {
      const fragment = document.createDocumentFragment();
      attempts.forEach((attempt, index) => {
        const li = document.createElement('li');
        li.textContent = `${index + 1}. ${attempt.guess} → Быки: ${attempt.bulls}, Коровы: ${attempt.cows}`;
        fragment.append(li);
      });
      state.history.replaceChildren(fragment);
      state.count.textContent = `Попыток: ${attempts.length}`;
      state.empty.hidden = attempts.length > 0;
      state.input.disabled = won;
      state.check.disabled = won;
    },
    message(text, invalid = false) {
      state.status.textContent = text;
      if (invalid) state.input.setAttribute('aria-invalid', 'true');
      else state.input.removeAttribute('aria-invalid');
    },
    clearInput(focus = false) {
      state.input.value = '';
      if (focus) state.input.focus();
    },
  };
  state.form = document.querySelector('#guess-form');
  state.input = document.querySelector('#guess');
  state.check = document.querySelector('#check');
  state.restart = document.querySelector('#new-game');
  state.history = document.querySelector('#history');
  state.count = document.querySelector('#count');
  state.empty = document.querySelector('#empty');
  state.status = document.querySelector('#status');
  return state;
}
