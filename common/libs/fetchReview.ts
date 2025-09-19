import apiUrl from '../config/apiUrl';

const res = {
  success: false,
  response_code: 200,
  message: 'review not found',
  data: null,
};

const fetchProduct = async (request: Record<string, any>) => {
  return fetch(`${apiUrl}/reviews/show?${new URLSearchParams(request)}`, {})
    .then((response) => {
      // console.log('fetch review response', response);
      if (response.status === 200) {
        return response.json();
      } else {
        return res;
      }
    })
    .then((json) => {
      // console.log('fetch review json', json);
      if (json.success) {
        // console.log('json data', json);
        return json;
      }
      return json;
    })
    .catch(() => {
      // console.log('error', error);
      return res;
    });
};

export default fetchProduct;
