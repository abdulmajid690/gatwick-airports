const validateEditProfile = (user: any) => {
  let errors = {
    state: 'validated',
    userTitleError: '',
    userFirstNameError: '',
    userLastNameError: '',
    userEmailError: '',
    userContactError: '',
  };

  if (user.title?.length === 0) {
    errors.state = 'error';
    errors.userTitleError = 'Title field is required';
  }
  if (!user.first_name?.match(/^[a-z ,.'-]+$/i)) {
    errors.state = 'error';
    errors.userFirstNameError = 'Invalid first name';
  }
  if (user.first_name?.length === 0) {
    errors.state = 'error';
    errors.userFirstNameError = 'First name field is required';
  }
  if (!user.last_name?.match(/^[a-z ,.'-]+$/i)) {
    errors.state = 'error';
    errors.userLastNameError = 'Invalid last name';
  }
  if (user.last_name?.length === 0) {
    errors.state = 'error';
    errors.userLastNameError = 'Last name field is required';
  }
  if (
    !user.email.match(/^\w+[\w-\.]*\@\w+((-\w+)|(\w*))\.[a-z.]{2,6}$/) ||
    !user.email.match(
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
    )
  ) {
    errors.state = 'error';
    errors.userEmailError = 'Invalid email address';
  }
  if (user.email?.length === 0) {
    errors.state = 'error';
    errors.userEmailError = 'Email field is required';
  }
  if (!user.contact_no.match(/^[0-9-+\s]+$/)) {
    errors.state = 'error';
    errors.userContactError = 'Invalid mobile number';
  }
  if (user.contact_no?.length === 0) {
    errors.state = 'error';
    errors.userContactError = 'Mobile field is required';
  }

  return errors;
};

export default validateEditProfile;
