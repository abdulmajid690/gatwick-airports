import apiKey from "../config/apiKey";

const res = {
  success: false,
  response_code: 200,
  message: "companies found",
  data: null,
};

const fetchAirport = async (url: string) => {
  return fetch(`${url}/airports?key=${apiKey}`, {})
    .then((response) => {
      // console.log('response', response)
      if (response.status === 200) {
        return response.json();
      } else {
        return res;
      }
    })
    .then((json) => {
      // console.log('json', json);
      if (json.success) {
        return json.data;
      }
      return false;
    })
    .catch(() => {
      return res;
    });
};

export default fetchAirport;
