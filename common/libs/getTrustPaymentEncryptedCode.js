const getTrustPaymentEncryptedCode = async ({ apiKey, amount }) => {
  try {
    const response = await fetch(`/api/trustpayment-booking-code`, {
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      method: "POST",
      body: JSON.stringify({
        key: apiKey,
        amount: amount.toFixed(2),
      }),
    });
    const json = await response.json();
    if (json.success === true) {
      return json.data;
    } else {
      return "";
    }
  } catch (e) {
    return "";
  }
};

export default getTrustPaymentEncryptedCode;
