import { postComment, SERVER_ERROR, SHORT_TEXT_ERROR } from './api.js';
import { loadComments } from './loadComments.js';

export function initAddComment() {
  const formElement = document.querySelector('.add-form');
  const loadingElement = document.querySelector('.add-form-loading');
  const nameInput = document.querySelector('.add-form-name');
  const textInput = document.querySelector('.add-form-text');
  const buttonElement = document.querySelector('.add-form-button');

  // Дополнительное задание: при ошибке 500 автоматически повторяем запрос
  function sendComment(name, text) {
    return postComment(name, text).catch((error) => {
      if (error.message === SERVER_ERROR) {
        return sendComment(name, text);
      }
      throw error;
    });
  }

  function handlePostClick() {
    const name = nameInput.value.trim();
    const text = textInput.value.trim();

    if (name.length < 3 || text.length < 3) {
      alert(SHORT_TEXT_ERROR);
      return;
    }

    formElement.style.display = 'none';
    loadingElement.style.display = 'block';

    sendComment(name, text)
      .then(() => loadComments())
      .then(() => {
        nameInput.value = '';
        textInput.value = '';
      })
      .catch((error) => {
        alert(error.message);
      })
      .finally(() => {
        formElement.style.display = '';
        loadingElement.style.display = 'none';
      });
  }

  buttonElement.addEventListener('click', handlePostClick);
}