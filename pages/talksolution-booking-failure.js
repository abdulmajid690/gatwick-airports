import bodyParser from 'body-parser';
import {promisify} from 'util';
const getBody = promisify(bodyParser.urlencoded());

export async function getServerSideProps({query, req, res}) {
  if (req.method === 'POST') {
    await getBody(req, res);

    return {
      redirect: {
        permanent: false,
        destination: `/error?${new URLSearchParams(query)}`,
      },
    };
  }
  return {
    props: {},
  };
}

export default function Details() {
  return <h1>Redirecting</h1>;
}
