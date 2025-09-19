import bodyParser from 'body-parser';
import {promisify} from 'util';
import ErrorPage from '../common/Components/ErrorPage/ErrorPage'
const getBody = promisify(bodyParser.urlencoded());

export async function getServerSideProps({query, req, res}) {
  if (req.method === 'POST') {
    await getBody(req, res);

    let multiRref = req.body.orderRef.split('&');
    let updateQuery = {
      ...query,
      bookingReference: multiRref[0],
      reference_no: multiRref[1],
      transactionID: req.body.transactionID,
      paymentMethod: 'Takepayment',
    };
    let endpoint = 'success';
    if (req.body?.responseCode === '0') {
      endpoint = 'success';
    } else {
      endpoint = 'error';
    }

    return {
      redirect: {
        permanent: false,
        destination: `/${endpoint}?${new URLSearchParams(updateQuery)}`,
      },
    };
  }
  return {
    props: {},
  };
}

export default function Details() {
  return (
    <ErrorPage
      description="
  Something went wrong while updating the payment record please contact with
  Site Administrator.
"
    />
  );
}
