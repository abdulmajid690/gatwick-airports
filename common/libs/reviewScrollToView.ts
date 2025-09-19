export default function reviewScrollToView(errors: Record<string, string>) {
  let stateError = Object.values(errors)[0];
  let titleError = Object.keys(errors)[1];

  const singleError = document.querySelector(`[name="${titleError}"]`);

  if (stateError !== 'validated') {
    // @ts-ignore
    singleError.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  }

  return singleError;
}
