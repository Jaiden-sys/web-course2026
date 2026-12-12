import { createSnakeModel, moveInterval } from './model.mjs';
import { createSnakeView } from './view.mjs';
export function startSnake() {
  const model = createSnakeModel();
  const view = createSnakeView();
  let lastTime = null,
    accumulator = 0,
    frame;
  function loop(time) {
    if (lastTime === null) lastTime = time;
    accumulator += Math.min(time - lastTime, 300);
    lastTime = time;
    if (!model.gameOver && !model.paused) {
      while (accumulator >= moveInterval && !model.gameOver) {
        model.update();
        accumulator -= moveInterval;
      }
    } else accumulator = 0;
    view.render(model);
    if (!model.gameOver) frame = requestAnimationFrame(loop);
  }
  function restart() {
    cancelAnimationFrame(frame);
    model.reset();
    lastTime = null;
    accumulator = 0;
    view.render(model);
    frame = requestAnimationFrame(loop);
  }
  view.bind({
    onDirection: (name) => model.changeDirection(name),
    onRestart: restart,
    onPause: () => {
      model.pause();
      view.render(model);
    },
    onVisibility: (hidden) => {
      if (hidden) model.pause(true);
      lastTime = null;
      accumulator = 0;
      view.render(model);
    },
    onHide: () => cancelAnimationFrame(frame),
  });
  restart();
}

startSnake();
