const PERSONAL_KEY = 'zelimkhan-khazhmuradov';
const BASE_URL = `https://wedev-api.sky.pro/api/v1/${PERSONAL_KEY}/comments`;

export const SERVER_ERROR = 'Сервер сломался, попробуй позже';
export const NETWORK_ERROR = 'Кажется, у вас сломался интернет, попробуйте позже';
export const SHORT_TEXT_ERROR = 'Имя и комментарий должны быть не короче 3 символов';

function request(options) {
  return fetch(BASE_URL, options).catch(() => {
    throw new Error(NETWORK_ERROR);
  });
}

export function fetchComments() {
  return request()
    .then((response) => {
      if (!response.ok) {
        throw new Error(SERVER_ERROR);
      }
      return response.json();
    })
    .then((data) => data.comments);
}

export function postComment(name, text) {
  return request({
    method: 'POST',
    body: JSON.stringify({
      name,
      text,
      // forceError: true, // раскомментируйте только для проверки, потом удалите
    }),
  }).then((response) => {
    if (response.status === 201) {
      return;
    }
    if (response.status === 400) {
      throw new Error(SHORT_TEXT_ERROR);
    }
    throw new Error(SERVER_ERROR);
  });
}