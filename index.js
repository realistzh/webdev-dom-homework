import { loadComments } from './modules/loadComments.js';
import { initAddComment } from './modules/initAddComment.js';
import { showCommentsPage, showLoginPage } from './modules/pages.js';

const listElement = document.querySelector('.comments');

listElement.textContent = 'Загрузка комментариев...';

showCommentsPage();

loadComments().catch((error) => {
  listElement.textContent = error.message;
});

initAddComment();

document.querySelector('.auth-link').addEventListener('click', (event) => {
  event.preventDefault();
  showLoginPage();
});