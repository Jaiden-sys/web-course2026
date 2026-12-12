export const size = 20;
export const cell = 20;
export const moveInterval = 150;
export const directions = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};
export function createSnakeModel({ fruitValue = 1 } = {}) {
  const state = {
    reset() {
      state.snake = [
        { x: 5, y: 10 },
        { x: 4, y: 10 },
        { x: 3, y: 10 },
      ];
      state.direction = directions.right;
      state.pendingDirection = state.direction;
      state.score = 0;
      state.growth = 0;
      state.fruitValue = Math.max(1, Math.floor(fruitValue));
      state.gameOver = false;
      state.paused = false;
      state.turnQueued = false;
      state.message = 'Игра идёт.';
      state.apple = state.spawnApple();
    },
    spawnApple() {
      const free = [];
      for (let y = 0; y < size; y++)
        for (let x = 0; x < size; x++)
          if (!state.snake.some((segment) => segment.x === x && segment.y === y))
            free.push({ x, y });
      return free.length ? free[Math.floor(Math.random() * free.length)] : null;
    },
    checkCollision(head, body) {
      return (
        head.x < 0 ||
        head.x >= size ||
        head.y < 0 ||
        head.y >= size ||
        body.some((segment) => segment.x === head.x && segment.y === head.y)
      );
    },
    finish(message) {
      state.gameOver = true;
      state.message = `${message} Итоговый счёт: ${state.score}.`;
    },
    update() {
      if (state.gameOver || state.paused) return;
      state.direction = state.pendingDirection;
      state.turnQueued = false;
      const head = {
        x: state.snake[0].x + state.direction.x,
        y: state.snake[0].y + state.direction.y,
      };
      const eating = state.apple && head.x === state.apple.x && head.y === state.apple.y;
      // Хвост покидает клетку на обычном ходу: в него можно переместить голову.
      if (
        state.checkCollision(
          head,
          eating || state.growth > 0 ? state.snake : state.snake.slice(0, -1),
        )
      ) {
        state.finish('Игра окончена.');
        return;
      }
      state.snake.unshift(head);
      if (eating) {
        state.score += state.fruitValue;
        state.growth += state.fruitValue;
        state.apple = state.spawnApple();
        if (!state.apple) state.finish('Победа! Поле заполнено.');
      }

      if (state.growth > 0) state.growth--;
      else state.snake.pop();
    },
    changeDirection(name) {
      const next = directions[name];
      if (!next || state.gameOver || state.paused || state.turnQueued) return;
      if (next.x === -state.direction.x && next.y === -state.direction.y) return;
      state.pendingDirection = next;
      state.turnQueued = true;
    },
    pause(value = !state.paused) {
      if (state.gameOver) return;
      state.paused = value;
      state.message = value ? 'Пауза.' : 'Игра идёт.';
    },
  };
  state.reset();
  return state;
}
