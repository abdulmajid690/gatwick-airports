export default function ScrollToView(errors: any, str: string, state: string) {
  let titleValue;
  let firstNameValue;
  let lastNameValue;
  let emailValue;
  let mobileValue;
  let makeValue;
  let colorValue;

  if (errors) {
    titleValue = errors[0];
    firstNameValue = errors[1];
    lastNameValue = errors[2];
    emailValue = errors[3];
    mobileValue = errors[4];
    makeValue = errors[0];
    colorValue = errors[1];
  }

  let singleError = document.querySelector(`[name="${str}"]`);

  if (state === 'error') {
    // @ts-ignore
    singleError?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  }

  return singleError;
}
