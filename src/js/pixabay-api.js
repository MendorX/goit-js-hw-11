import axios from 'axios';

const API_KEY = import.meta.env.VITE_PIXABAY_API_KEY;
const cache = new Map();
const DAY = 24 * 60 * 60 * 1000;

export function getImagesByQuery(query) {
  const cached = cache.get(query);
  if (cached && Date.now() < cached.expires) {
    return Promise.resolve(cached.data);
  }

  return axios
    .get('https://pixabay.com/api/', {
      params: {
        key: API_KEY,
        q: query,
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: true,
        per_page: 9,
      },
      timeout: 15000,
    })
    .then(({ data }) => {
      cache.set(query, { data, expires: Date.now() + DAY });
      return data;
    });
}
