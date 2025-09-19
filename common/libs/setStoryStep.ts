export default function setStoryStep(
  id: string,
  pathname: string,
  extra: string = '',
) {
  return fetch(`/api/step`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      id,
      pathname,
      params: location.search + extra,
    }),
  }).then((res) => res.json());
}
