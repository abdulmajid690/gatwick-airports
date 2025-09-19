import nc from 'next-connect';
import cors from 'cors';
import apiUrl from '../../common/config/apiUrl';
import {NextApiRequest, NextApiResponse} from 'next';

const handler = nc()
  // use connect based middleware
  .use(cors())
  .post(async (req: NextApiRequest, res: NextApiResponse) => {
    fetch(`${apiUrl}/stripe/paymentIntent/retrieve`, {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
      method: 'POST',
      body: JSON.stringify(req.body),
    })
      .then((response) => {
        if (response.status === 200) {
          return response.json();
        } else {
          res.json({
            success: false,
            message: 'network error',
          });
        }
      })
      .then((json) => {
        if (json.success === true) {
          res.json(json);
        } else {
          res.json({
            success: false,
            message: json.message,
          });
        }
      })
      .catch((error) => {
        res.json({
          success: false,
          message: error.message,
        });
      });
  });

export default handler;
