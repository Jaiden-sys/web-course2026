import { size, cell } from './model.mjs';
export function createSnakeView() {
  const state = {
    bind({ onDirection, onRestart, onPause, onVisibility, onHide }) {
      window.addEventListener('keydown', (event) => {
        const name = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' }[
          event.key
        ];
        // Стрелки внутри интерактивных полей оставляем браузеру.
        if (name && !event.target.matches('input, textarea, select, [contenteditable="true"]')) {
          event.preventDefault();
          onDirection(name);
        }
      });
      document
        .querySelectorAll('[data-direction]')
        .forEach((button) =>
          button.addEventListener('click', () => onDirection(button.dataset.direction)),
        );
      document.querySelector('#restart').addEventListener('click', onRestart);
      state.pause.addEventListener('click', onPause);
      document.addEventListener('visibilitychange', () => onVisibility(document.hidden));
      window.addEventListener('pagehide', onHide);
    },
    render(model) {
      // Не переписываем DOM на каждом кадре, если значения не изменились.
      const score = `Счёт: ${model.score}`;
      const pause = model.paused ? 'Продолжить' : 'Пауза';
      if (state.score.textContent !== score) state.score.textContent = score;
      if (state.status.textContent !== model.message) state.status.textContent = model.message;
      if (state.pause.textContent !== pause) state.pause.textContent = pause;
      state.draw(model);
    },
    draw({ snake, apple }) {
      const ctx = state.ctx;
      ctx.fillStyle = '#f4f7fc';
      ctx.fillRect(0, 0, 400, 400);
      ctx.strokeStyle = '#e2e8f1';
      ctx.lineWidth = 1;
      for (let i = 0; i <= size; i++) {
        ctx.beginPath();
        ctx.moveTo(i * cell, 0);
        ctx.lineTo(i * cell, 400);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * cell);
        ctx.lineTo(400, i * cell);
        ctx.stroke();
      }
      if (apple) {
        ctx.fillStyle = '#d95030';
        ctx.beginPath();
        ctx.arc(apple.x * cell + 10, apple.y * cell + 10, 7, 0, Math.PI * 2);
        ctx.fill();
      }
      snake.forEach((segment, index) => {
        ctx.fillStyle = index === 0 ? '#0066cc' : '#73a6d9';
        ctx.fillRect(segment.x * cell + 2, segment.y * cell + 2, cell - 4, cell - 4);
      });
    },
  };
  state.canvas = document.querySelector('#game');
  state.ctx = state.canvas.getContext('2d');
  state.score = document.querySelector('#score');
  state.status = document.querySelector('#status');
  state.pause = document.querySelector('#pause');
  return state;
}
