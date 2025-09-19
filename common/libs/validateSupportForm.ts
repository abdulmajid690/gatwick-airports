const validateSupportForm = (form: any) => {
  let errors = {
    state: 'validated',
    bookingReferenceError: '',
    fullNameError: '',
    mobileNumberError: '',
    supportEmailError: '',
    departmentError: '',
    subjectError: '',
    messageError: '',
    agreeError: '',
  };

  if (form.bookingReference?.length === 0) {
    errors.state = 'error';
    errors.bookingReferenceError = 'Booking reference field is required';
  }
  if (form.full_name?.length === 0) {
    errors.state = 'error';
    errors.fullNameError = 'Full name field is required';
  }
  if (form.mobile_number?.length === 0) {
    errors.state = 'error';
    errors.mobileNumberError = 'Mobile number field is required';
  }
  if (form.email?.length === 0) {
    errors.state = 'error';
    errors.supportEmailError = 'Email field is required';
  }
  if (form.department?.length === 0) {
    errors.state = 'error';
    errors.departmentError = 'Department field is required';
  }
  if (form.subject?.length === 0) {
    errors.state = 'error';
    errors.subjectError = 'Subject field is required';
  }
  if (form.message?.length === 0) {
    errors.state = 'error';
    errors.messageError = 'Message field is required';
  }
  if (!form.agree) {
    errors.state = 'error';
    errors.agreeError = 'Please accept this checkbox';
  }

  return errors;
};

export default validateSupportForm;
