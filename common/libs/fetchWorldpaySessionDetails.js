import domainUrl from "../config/domainUrl";

const fetchWorldpaySessionDetails = async ({
  key,
  reference_no,
  multi_mode_reference_no,
  sessionId,
}) => {
  try {
    const response = await fetch(
      `${domainUrl}/api/fetch-worldpay-session-details`,
      {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
        method: "POST",
        body: JSON.stringify({
          key: key,
          reference_no,
          multi_mode_reference_no,
          sessionId,
        }),
      }
    );
    const json = await response.json();

    if (json.success === true) {
      return json.data;
    } else {
      return "";
    }
  } catch (e) {
    console.log(e, "error");
    return "";
  }
};

export default fetchWorldpaySessionDetails;
