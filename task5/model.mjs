export function createSimonModel() {
  const state = {
    reset() {
      state.sequence = [];
      state.playerIndex = 0;
      state.phase = 'idle';
    },
    nextRound() {
      state.phase = 'showing';
      state.playerIndex = 0;
      state.sequence.push(Math.floor(Math.random() * 4));
    },
    answer(index) {
      if (state.phase !== 'input') return 'ignored';
      if (state.sequence[state.playerIndex] !== index) {
        state.phase = 'over';
        return 'wrong';
      }
      state.playerIndex++;
      if (state.playerIndex === state.sequence.length) {
        state.phase = 'between';
        return 'complete';
      }
      return 'correct';
    },
  };
  state.reset();
  return state;
}
