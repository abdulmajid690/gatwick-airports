export default function vehicleScrollToView(errors: Record<string, string>) {
  let stateError = Object.values(errors)[0];
  let reg_no = Object.keys(errors)[9];

  const singleError = document.querySelector(`[name="${reg_no}"]`);

  if (stateError !== "validated") {
    // @ts-ignore
    singleError?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }
  return singleError;
}
