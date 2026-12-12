import { createSimonModel } from './model.mjs';
import { createSimonView } from './view.mjs';
export function startSimon() {
  const model = createSimonModel();
  const view = createSimonView();
  const timers = new Set();
  function schedule(callback, delay) {
    const id = setTimeout(() => {
      timers.delete(id);
      callback();
    }, delay);
    timers.add(id);
  }
  function clearTimers() {
    timers.forEach(clearTimeout);
    timers.clear();
    view.clearHighlights();
  }
  function flash(index, duration) {
    view.highlight(index, true);
    view.tone(index);
    schedule(() => view.highlight(index, false), duration);
  }
  function playSequence(index = 0) {
    if (model.phase !== 'showing') return;
    flash(model.sequence[index], 500);
    schedule(() => {
      if (index + 1 < model.sequence.length) playSequence(index + 1);
      else {
        model.playerIndex = 0;
        model.phase = 'input';
        view.render(model, 'Ваш ход. Повторите последовательность.');
      }
    }, 780);
  }
  function nextRound() {
    model.nextRound();
    view.render(model, 'Смотрите и запоминайте…');
    schedule(() => playSequence(), 500);
  }
  function start() {
    clearTimers();
    model.reset();
    nextRound();
  }
  function answer(index) {
    const result = model.answer(index);
    if (result === 'ignored') return;
    if (result === 'wrong') {
      clearTimers();
      view.render(
        model,
        `Ошибка. Вы дошли до уровня ${model.sequence.length}. Нажмите «Старт», чтобы сыграть снова.`,
      );
      return;
    }
    flash(index, 180);
    if (result === 'complete') {
      view.render(model, 'Верно! Следующий раунд…');
      schedule(nextRound, 750);
    }
  }
  view.bind({
    onPad: answer,
    onStart: start,
    onHide: () => {
      clearTimers();
      model.reset();
      view.render(model);
    },
  });
  view.render(model);
}

startSimon();
