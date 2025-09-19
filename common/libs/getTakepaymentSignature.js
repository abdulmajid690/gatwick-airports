import apiKey from '../config/apiKey';
import domainUrl from '../config/domainUrl';

const getTakepaymentSignature = async ({
  referenceNo,
  multiModeReference,
  amount,
  redirectUrl,
}) => {
  try {
    const response = await fetch(`/api/generate-takepayment-encryption`, {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
      method: 'POST',

      body: JSON.stringify({
        key: apiKey,
        multi_mode_reference_no: multiModeReference,
        reference_no: referenceNo,
        amount: amount.toFixed(2),
        redirectUrl,
      }),
    });
    const json = await response.json();
    if (json.success === true) {
      return json.data;
    } else {
      return '';
    }
  } catch (e) {
    return '';
  }
};

export default getTakepaymentSignature;
