import { postComment, SERVER_ERROR, SHORT_TEXT_ERROR } from './api.js';
import { loadComments } from './loadComments.js';

export function initAddComment() {
  const formElement = document.querySelector('.add-form');
  const loadingElement = document.querySelector('.add-form-loading');
  const textInput = document.querySelector('.add-form-text');
  const buttonElement = document.querySelector('.add-form-button');

  function sendComment(text) {
    return postComment(text).catch((error) => {
      if (error.message === SERVER_ERROR) {
        return sendComment(text);
      }
      throw error;
    });
  }

  function handlePostClick() {
    const text = textInput.value.trim();

    if (text.length < 3) {
      alert(SHORT_TEXT_ERROR);
      return;
    }

    formElement.style.display = 'none';
    loadingElement.style.display = 'block';

    sendComment(text)
      .then(() => loadComments())
      .then(() => {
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