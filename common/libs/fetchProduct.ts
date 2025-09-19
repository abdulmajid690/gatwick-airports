import apiUrl from "../config/apiUrl";

const res = {
  success: false,
  response_code: 200,
  message: "companies found",
  data: null,
};

const fetchProduct = async (request: Record<string, string>) => {
  console.log('request', request)
  // return;
  return fetch(`${apiUrl}/product?${new URLSearchParams(request)}`, {})
    .then((response) => {
      // console.log('response', response);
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
      // console.log('error', error);
      return res;
    });
}

export default fetchProduct;
