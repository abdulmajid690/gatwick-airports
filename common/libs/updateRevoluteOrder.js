const updateRevoluteOrder = async ({ apiKey, amount, order_id, reference }) => {
  try {
    const response = await fetch(`/api/update-revolute-order`, {
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      method: "POST",
      body: JSON.stringify({
        key: apiKey,
        amount: amount.toFixed(2),
        reference: reference,
        order_id: order_id,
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

export default updateRevoluteOrder;
