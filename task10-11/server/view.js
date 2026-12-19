export function renderSuccess(response, value, status = 200) {
  if (status === 204) response.status(status).end();
  else response.status(status).json(value);
}
export function renderError(response, error) {
  const status = error.status || 500;
  response
    .status(status)
    .json({ error: error.status ? error.message : 'Ошибка сервера. Попробуйте ещё раз.' });
}
