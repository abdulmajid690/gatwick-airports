import apiKey from '../config/apiKey';

export default function setStory(
  id: string,
  source: string | undefined,
  pId: string | undefined,
) {
  return fetch(`/api/story`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      id,
      key: apiKey,
      params: location.search,
      source: source,
      p_id: pId,
      agent: navigator.userAgent,
    }),
  }).then((res) => res.json());
}
