import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import { getImagesByQuery, hasApiKey, setApiKey } from './js/pixabay-api.js';
import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
} from './js/render-functions.js';

const form = document.querySelector('.form');
const dialog = document.querySelector('dialog');
const keyInput = dialog.querySelector('input');
dialog
  .querySelector('button[type="button"]')
  .addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  keyInput.value = '';
});
dialog.querySelector('form').addEventListener('submit', event => {
  event.preventDefault();
  if (!keyInput.value.trim()) return;
  setApiKey(keyInput.value.trim());
  dialog.close();
  form.requestSubmit();
});
let latestSearch = 0;

function showError(message) {
  iziToast.error({
    message,
    class: 'search-error',
    position: 'topRight',
    backgroundColor: '#ef4040',
    progressBarColor: '#b51b1b',
    icon: 'error-icon',
  });
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const query = form.elements['search-text'].value.trim();
  // Пізня відповідь попереднього запиту не повинна змінити нові результати.
  const searchId = ++latestSearch;
  clearGallery();
  document.querySelectorAll('.iziToast.search-error').forEach(toast => {
    iziToast.hide({}, toast);
  });

  if (!query) {
    hideLoader();
    return;
  }

  if (!hasApiKey()) {
    hideLoader();
    dialog.showModal();
    return;
  }
  form.reset();
  showLoader();
  getImagesByQuery(query)
    .then(data => {
      if (searchId !== latestSearch) return;
      if (!data.hits.length) {
        showError(
          'Sorry, there are no images matching your search query. Please try again!'
        );
        return;
      }

      createGallery(data.hits);
    })
    .catch(error => {
      if (searchId === latestSearch) {
        if ([400, 401, 403].includes(error.response?.status)) {
          setApiKey('');
          showError('Please check your Pixabay API key and try again.');
          return;
        }
        showError('Could not load images. Please try again!');
      }
    })
    .finally(() => {
      if (searchId === latestSearch) hideLoader();
    });
});
