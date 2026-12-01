import { user } from './user.js';
import { renderLogin } from './renderLogin.js';
import { loadComments } from './loadComments.js';

export function showCommentsPage() {
  const loginPage = document.querySelector('.login-page');
  const commentsPage = document.querySelector('.comments-page');
  const authHint = document.querySelector('.auth-hint');
  const formElement = document.querySelector('.add-form');
  const nameInput = document.querySelector('.add-form-name');

  loginPage.style.display = 'none';
  commentsPage.style.display = '';

  if (user) {
    authHint.style.display = 'none';
    formElement.style.display = '';
    nameInput.value = user.name;
    nameInput.readOnly = true;
  } else {
    authHint.style.display = '';
    formElement.style.display = 'none';
  }
}

export function showLoginPage() {
  const loginPage = document.querySelector('.login-page');
  const commentsPage = document.querySelector('.comments-page');

  commentsPage.style.display = 'none';
  loginPage.style.display = '';

  renderLogin({
    onSuccess: () => loadComments().then(() => showCommentsPage()),
    onBack: () => showCommentsPage(),
  });
}