const getWorldpaySession = async ({
  key,
  customerName,
  customerEmail,
  customerMobile,
  reference_no,
  multi_mode_reference_no,
  amount,
  storeUrl,
  notifyUrl,
  cancelUrl,
}) => {
  try {
    const response = await fetch(`/api/booking-worldpay-code`, {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
      method: 'POST',
      body: JSON.stringify({
        key: key,
        customerName,
        customerEmail,
        customerMobile,
        reference_no,
        multi_mode_reference_no,
        amount: amount.toFixed(2),
        storeUrl,
        notifyUrl,
        cancelUrl,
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

export default getWorldpaySession;
