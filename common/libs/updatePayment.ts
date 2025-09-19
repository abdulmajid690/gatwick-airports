import apiUrl from "../config/apiUrl";
import apiKey from "../config/apiKey";
import { ParsedUrlQuery } from "querystring";

export type PaymentRequest = {};

const updatePayment = async (query: ParsedUrlQuery) => {
  return fetch(`${apiUrl}/payments/update`, {
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    },
    method: "POST",
    body: JSON.stringify({
      key: apiKey,
      multi_mode_reference_no: query.bookingReference,
      //@ts-ignore
      reference_no: query.reference_no.split(","),
      transaction_id: query.transactionID,
      payment_intent: query?.payment_intent,
      payment_type: query?.paymentMethod ? query?.paymentMethod : "stripe",
      opitech_payment: query?.opitech
    }),
  })
    .then((response) => {
      return response.json();
    })
    .then((json) => {
      if (json.success === true) {
        return json;
      } else {
        return json;
      }
    })
    .catch((error) => {
      // console.log(error, "error one");
      // return error;
    });
};

export default updatePayment;
