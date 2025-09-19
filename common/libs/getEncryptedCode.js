import domainUrl from "../config/domainUrl";

const getEncryptedCode = async ({
  talksolution,
  multiModeReference,
  amount,
  email,
  firstName,
  lastName,
  successUrl,
  failureUrl,
}) => {
  try {
    const response = await fetch(`/api/booking-code`, {
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      method: "POST",
      body: JSON.stringify({
        tId: talksolution.tId,
        key: talksolution.key,
        hash: talksolution.hash,
        version: talksolution.version,
        firstName,
        lastName,
        email,
        amount: amount.toFixed(2),
        multiModeReference,
        successUrl,
        failureUrl,
      }),
    });
    const json = await response.json();
    if (json.success === true) {
      return json.data;
    } else {
      return "";
    }
  } catch (e) {
    return "";
  }
};

export default getEncryptedCode;
