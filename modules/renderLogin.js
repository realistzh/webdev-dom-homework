import { login } from './api.js';

export function renderLogin({ onSuccess, onBack }) {
  const loginPage = document.querySelector('.login-page');

  loginPage.innerHTML = `
    <div class="login-form">
      <h3 class="login-title">Авторизация</h3>
      <input type="text" class="login-input" placeholder="Логин" />
      <input type="password" class="login-password" placeholder="Пароль" />
      <button class="login-button">Войти</button>
      <a href="#" class="login-back">Назад к комментариям</a>
    </div>
  `;

  const loginInput = loginPage.querySelector('.login-input');
  const passwordInput = loginPage.querySelector('.login-password');
  const loginButton = loginPage.querySelector('.login-button');
  const backLink = loginPage.querySelector('.login-back');

  loginButton.addEventListener('click', () => {
    const loginValue = loginInput.value.trim();
    const password = passwordInput.value.trim();

    if (loginValue === '' || password === '') {
      alert('Введите логин и пароль');
      return;
    }

    loginButton.disabled = true;

    login(loginValue, password)
      .then(() => onSuccess())
      .catch((error) => {
        alert(error.message);
      })
      .finally(() => {
        loginButton.disabled = false;
      });
  });

  backLink.addEventListener('click', (event) => {
    event.preventDefault();
    onBack();
  });
}