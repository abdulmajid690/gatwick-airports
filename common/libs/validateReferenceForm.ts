const validateReferenceForm = (form: any) => {
  let errors = {
    state: 'validated',
    referenceError: '',
    numbersError: '',
    emailError: '',
  };

  if (form.bookingReference.length === 0) {
    errors.state = 'error';
    errors.referenceError = 'Booking Reference field is required';
  }
  if (form.email.length === 0) {
    errors.state = 'error';
    errors.emailError = 'Email field is required';
  }

  // reviewScrollToView(errors);
  return errors;
};

export default validateReferenceForm;
