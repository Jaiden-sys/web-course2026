import { renderSuccess, renderError } from './view.js';
export function endpoint(action, status = 200) {
  return (request, response) => {
    try {
      renderSuccess(response, action(request), status);
    } catch (error) {
      renderError(response, error);
    }
  };
}
