const createIntent = async (request: any) => {
  return fetch(`/api/create-payment-intent`, {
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
        return json;
      }
      // throw Error(json.message);
    })
    .catch((error) => {
      console.log("error", error);
      // throw Error(error.message);
    });
};
export default createIntent;
