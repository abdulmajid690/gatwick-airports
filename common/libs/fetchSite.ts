import apiKey from "../config/apiKey";
import apiUrl from "../config/apiUrl";

const fetchSite = async (req: Record<string, string>) => {
  return fetch(`${apiUrl}/sites?${new URLSearchParams(req)}`, {})
    .then((response) => {
      if (response.status === 200) {
        return response.json();
      } else {
        return null;
      }
    })
    .then((json) => {
      if (json.success === true) {
        return json.data;
      }
      return null;
    })
    .catch((error) => {
      // console.log("error", error);
      return null;
    });
};

export default fetchSite;
