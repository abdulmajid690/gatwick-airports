import apiUrl from '../config/apiUrl';

export default function setStep() {
  return fetch(`${apiUrl}/step`).then((res) => res.json());
}
