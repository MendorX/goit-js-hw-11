import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import { getImagesByQuery } from './js/pixabay-api.js';
import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
} from './js/render-functions.js';

const form = document.querySelector('.form');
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
  iziToast.destroy();

  if (!query) {
    hideLoader();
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
    .catch(() => {
      if (searchId === latestSearch) {
        showError('Could not load images. Please try again!');
      }
    })
    .finally(() => {
      if (searchId === latestSearch) hideLoader();
    });
});
