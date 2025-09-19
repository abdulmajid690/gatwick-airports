import apiKey from '../config/apiKey';
import apiUrl from '../config/apiUrl';

const fetchChangePassword = async (req: any) => {
  console.log('req', req);
  // return;
  return fetch(`${apiUrl}/login-password`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${req?.token}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      key: apiKey,
      email: req?.email,
      password: req?.password,
    }),
  })
    .then((response) => {
      console.log('response', response);
      return response.json();
    })
    .then((json) => {
      console.log('json', json);
      return json;
    })
    .catch((error) => {
      return {
        success: false,
        message: error.message,
      };
    });
};
export default fetchChangePassword;
