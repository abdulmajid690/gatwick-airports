import apiUrl from "../config/apiUrl";

const fetchTerminals = async (airport: string) => {
  return fetch(`${apiUrl}/terminals/${airport}`)
    .then((response) => {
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

export default fetchTerminals;
