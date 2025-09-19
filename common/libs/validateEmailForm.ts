const validateEmailForm = (form: any) => {
  let errors = {
    state: 'validated',
    vehicleOrReg_noError: '',
    emailAddressError: '',
  };

  if (form.emailAddress?.length === 0) {
    errors.state = 'error';
    errors.emailAddressError = 'Email field is required';
  }
  if (form.vehicleOrReg_no?.length === 0) {
    errors.state = 'error';
    errors.vehicleOrReg_noError = 'Mobile or Reg_no field is required';
  }

  return errors;
};

export default validateEmailForm;
