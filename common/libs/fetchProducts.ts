import moment from "moment";
import apiKey from "../config/apiKey";

const fetchProducts = async (query: any) => {
  return fetch(`/api/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      key: apiKey,
      departure: moment(query.departure).format("DD-MM-yyyy HH:mm"),
      arrival: moment(query.arrival).format("DD-MM-yyyy HH:mm"),
      discount_code: query.promocode?.toString() || "",
      airport: query.airport?.toString() || "",
      return_response: "full",
    }),
  })
    .then((response) => {
      // console.log('response', response)
      return response.json();
    })
    .then((json) => {
      return json;
    })
    .catch((error) => {
      return {
        success: false,
        message: error.message,
      };
    });
};
export default fetchProducts;
