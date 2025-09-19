import apiUrl from "../config/apiUrl";
import apiKey from "../config/apiKey";

const res = {
  success: false,
  response_code: 200,
  message: "companies found",
  data: null,
};
const fetchBooking = async <T>(multi_mode_reference_no: T | string) => {
  return fetch(
    `${apiUrl}/bookings/show/${multi_mode_reference_no}?key=${apiKey}`,
    {}
  )
    .then((response) => {
      if (response.status === 200) {
        return response.json();
      } else {
        return res;
      }
    })
    .then((json) => {
      if (json.success) {
        return json.data;
      }
      return false;
    })
    .catch(() => {
      return res;
    });
};

export default fetchBooking;
