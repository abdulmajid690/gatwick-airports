import scrollToView from "./scrollToView";

export default function validateAgree(agree: boolean) {
  const errors = {
    state: "validated",
    agree: "",
  };

  if (!agree) {
    errors.agree = "Please check this checkbox to proceed with the booking.";
    errors.state = "errors";
  }

  // scrollToView(errors);
  return errors;
}
