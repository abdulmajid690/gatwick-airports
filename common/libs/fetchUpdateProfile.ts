import apiKey from '../config/apiKey';
import apiUrl from '../config/apiUrl';

const fetchUpdateProfile = async (req: any) => {
  console.log('req', req);
  // return;
  return fetch(`${apiUrl}/customer/profile/update`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${req?.token}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      key: apiKey,
      title: req.user?.title,
      email: req.user?.email,
      first_name: req.user?.first_name,
      last_name: req.user?.last_name,
      contact_no: req.user?.contact_no,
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
export default fetchUpdateProfile;
