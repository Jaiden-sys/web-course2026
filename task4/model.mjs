export function generateSecret() {
  const digits = [...'0123456789'];
  for (let i = digits.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [digits[i], digits[j]] = [digits[j], digits[i]];
  }
  return digits.slice(0, 4).join('');
}
export function validateGuess(value) {
  return typeof value === 'string' && /^\d{4}$/.test(value) && new Set(value).size === 4;
}
export function countBullsAndCows(secret, guess) {
  if (!validateGuess(secret) || !validateGuess(guess))
    throw new TypeError('Ожидаются четыре разные цифры.');
  let bulls = 0;
  let cows = 0;
  [...guess].forEach((digit, index) => {
    if (secret[index] === digit) bulls++;
    else if (secret.includes(digit)) cows++;
  });
  return { bulls, cows };
}
export function createBullsAndCowsModel() {
  const state = {
    reset() {
      state.secret = generateSecret();
      state.attempts = [];
      state.won = false;
    },
    guess(value) {
      if (state.won) return null;
      if (!validateGuess(value))
        throw new TypeError('Введите ровно четыре разные цифры без пробелов.');
      const result = countBullsAndCows(state.secret, value);
      state.attempts.push({ guess: value, ...result });
      state.won = result.bulls === 4;
      return result;
    },
  };
  state.reset();
  return state;
}
