const updateBooking = async (
  details: Record<string, string | number | boolean>
) =>
  fetch(`/api/booking-update`, {
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    },
    method: "POST",
    body: JSON.stringify(details),
  })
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

export default updateBooking;
