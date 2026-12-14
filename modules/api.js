import { user, setUser } from './user.js';

const PERSONAL_KEY = 'zelimkhan-khazhmuradov';
const BASE_URL = `https://wedev-api.sky.pro/api/v2/${PERSONAL_KEY}/comments`;
const AUTH_URL = 'https://wedev-api.sky.pro/api/user/login';

export const SERVER_ERROR = 'Сервер сломался, попробуй позже';
export const NETWORK_ERROR = 'Кажется, у вас сломался интернет, попробуйте позже';
export const SHORT_TEXT_ERROR = 'Комментарий должен быть не короче 3 символов';
export const WRONG_LOGIN_ERROR = 'Неверный логин или пароль';
export const UNAUTHORIZED_ERROR = 'Вы не авторизованы, войдите заново';

function request(url, options) {
  return fetch(url, options).catch(() => {
    throw new Error(NETWORK_ERROR);
  });
}

function authHeaders() {
  return user ? { Authorization: `Bearer ${user.token}` } : {};
}

export function fetchComments() {
  return request(BASE_URL, { headers: authHeaders() })
    .then((response) => {
      if (!response.ok) {
        throw new Error(SERVER_ERROR);
      }
      return response.json();
    })
    .then((data) => data.comments);
}

export function postComment(text) {
  return request(BASE_URL, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ text }),
  }).then((response) => {
    if (response.status === 201) {
      return;
    }
    if (response.status === 400) {
      throw new Error(SHORT_TEXT_ERROR);
    }
    if (response.status === 401) {
      throw new Error(UNAUTHORIZED_ERROR);
    }
    throw new Error(SERVER_ERROR);
  });
}

export function login(loginValue, password) {
  return request(AUTH_URL, {
    method: 'POST',
    body: JSON.stringify({ login: loginValue, password }),
  })
    .then((response) => {
      if (response.status === 400) {
        throw new Error(WRONG_LOGIN_ERROR);
      }
      if (!response.ok) {
        throw new Error(SERVER_ERROR);
      }
      return response.json();
    })
    .then((data) => {
      setUser(data.user);
    });
}