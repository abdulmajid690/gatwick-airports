import reviewScrollToView from './reviewScrollToView';

const validateReviewForm = (form: any) => {
  let errors = {
    state: 'validated',
    title: '',
    comments: '',
  };

  if (form.title.length === 0) {
    errors.state = 'error';
    errors.title = 'Please Enter Review Title ';
  }
  if (form.comments.length === 0) {
    errors.state = 'error';
    errors.comments = 'Please Enter Review Comments ';
  }

  reviewScrollToView(errors);
  return errors;
};

export default validateReviewForm;
