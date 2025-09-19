import nc from 'next-connect';
import cors from 'cors';
import {NextApiRequest, NextApiResponse} from 'next';
import apiUrl from '../../common/config/apiUrl';

const handler = nc()
  // use connect based middleware
  .use(cors())
  .post(async (req: NextApiRequest, res: NextApiResponse) => {
    try {
      const response = await fetch(`${apiUrl}/subscriber/store`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
        body: JSON.stringify(req.body),
      });

      const json = await response.json();

      res.json(json);
    } catch (e) {
      res.json({
        message: 'network error',
        success: false,
      });
    }
  });

export default handler;
