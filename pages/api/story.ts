import nc from 'next-connect';
import cors from 'cors';
import {NextApiRequest, NextApiResponse} from 'next';
import apiUrl from '../../common/config/apiUrl';

const handler = nc()
  // use connect based middleware
  .use(cors())
  .post(async (req: NextApiRequest, res: NextApiResponse) => {
    try {
      const response = await fetch(`${apiUrl}/stories/session/${req.body.id}`, {
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
        method: 'POST',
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
