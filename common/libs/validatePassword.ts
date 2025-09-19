const validatePassword = (form: any) => {
  let errors = {
    state: 'validated',
    passwordError: '',
    confirmPasswordError: '',
  };

  if (form.password?.length === 0) {
    errors.state = 'error';
    errors.passwordError = 'Password field is required';
  }
  if (form.confirmPassword !== form.password) {
    errors.state = 'error';
    errors.confirmPasswordError = 'Password did not match';
  }
  if (form.confirmPassword?.length === 0) {
    errors.state = 'error';
    errors.confirmPasswordError = 'Confirm password field is required';
  }

  return errors;
};

export default validatePassword;
