import apiKey from '../config/apiKey';

const fetchLogout = async (req: Record<string, string>) => {
  return fetch(`/api/logout`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${req?.token}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      key: apiKey,
      email: req?.email,
    }),
  })
    .then((response) => {
      // console.log('response', response);
      return response.json();
    })
    .then((json) => {
      // console.log('json', json);
      return json;
    })
    .catch((error) => {
      return {
        success: false,
        message: error.message,
      };
    });
};
export default fetchLogout;
