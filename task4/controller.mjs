import { createBullsAndCowsModel } from './model.mjs';
import { createBullsAndCowsView } from './view.mjs';
export function startBullsAndCows() {
  const model = createBullsAndCowsModel();
  const view = createBullsAndCowsView();
  function restart() {
    model.reset();
    view.render(model);
    view.message('Код загадан. Удачи!');
    view.clearInput(true);
  }
  function guess(value) {
    if (model.won) return;
    try {
      model.guess(value);
    } catch (error) {
      view.message(error.message, true);
      return;
    }
    view.message(
      model.won
        ? `Победа! Угадано за ${model.attempts.length} попыток`
        : 'Попробуйте ещё один вариант.',
    );
    view.clearInput();
    view.render(model);
  }
  view.bind({ onGuess: guess, onRestart: restart });
  restart();
}

startBullsAndCows();
