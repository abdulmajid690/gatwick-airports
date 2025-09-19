const fetchSignature= async (data: Record<string, string | number>) =>
  fetch(`/api/signature`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(data),
  })
    .then((response) => response.json())
    .then((json) => {
      return json.signature || '';
    })
    .catch(() => {
      // console.log('error', error);
      return '';
    });

export default fetchSignature;
