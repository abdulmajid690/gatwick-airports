import apiUrl from '../config/apiUrl';

export default function setConvertBooking<T>(
  id: T,
  multi_mode_reference_no: T,
  reference_no: T,
) {
  return fetch(`${apiUrl}/stories/convert`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      uid: id,
      multi_mode_reference_no,
      reference_no,
    }),
  }).then((res) => res.json());
}
