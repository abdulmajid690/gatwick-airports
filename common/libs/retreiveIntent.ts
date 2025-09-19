const updateIntent = async (request: any) => {
  return fetch(`/api/retreive-payment-intent`, {
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    },
    method: "POST",
    body: JSON.stringify(request),
  })
    .then((response) => {
      if (response.status === 200) {
        return response.json();
      } else {
        throw Error("Invalid request");
      }
    })
    .then((json) => {
      if (json.success === true) {
        return json.data;
      } else {
        return false;
      }
    })
    .catch((error) => {
      // console.log("error", error);
      // throw Error(error.message);
    });
};
export default updateIntent;
