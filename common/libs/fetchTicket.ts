import apiKey from '../config/apiKey';
import apiUrl from '../config/apiUrl';

const fetchTicket = async (req: any) => {
  console.log('req', req);
  // return;
  return fetch(`${apiUrl}/supports/store`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${req?.token}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      key: apiKey,
      reference_no: req?.reference_no,
      name: req?.name,
      email: req?.email,
      contact_no: req?.contact_no,
      type: req?.type,
      subject: req?.subject,
      instructions: req?.instructions,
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
export default fetchTicket;
