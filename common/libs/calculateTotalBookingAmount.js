const calculateTotalBookingAmount = (bookingDetails) => {
  let totalAmount = [];

  let response = bookingDetails.map((details, index) => {
    if (details?.booking_details.length) {
      let obj = details?.booking_details[0].payment;

      let sumAmount =
        parseFloat(obj?.amount) +
        parseFloat(obj?.extra_charges) +
        parseFloat(obj?.levy_charges) +
        parseFloat(obj?.admin_charges) +
        parseFloat(obj?.cancellation_charges) +
        parseFloat(obj?.sms_charges) -
        parseFloat(obj?.discount);

      totalAmount.push(sumAmount);

      return totalAmount;
    }
  });

  if (response?.length) {
    return response[0].reduce((partialSum, a) => partialSum + a, 0);
  } else {
    return totalAmount;
  }
};

export default calculateTotalBookingAmount;
