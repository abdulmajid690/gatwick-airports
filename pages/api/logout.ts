import nc from 'next-connect';
import cors from 'cors';
import {NextApiRequest, NextApiResponse} from 'next';
import apiUrl from '../../common/config/apiUrl';

const handler = nc()
  // use connect based middleware
  .use(cors())
  .post(async (req: NextApiRequest, res: NextApiResponse) => {
    try {
      const response = await fetch(`${apiUrl}/logout`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${req.headers.authorization}`,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          key: req.body.apiKey,
          email: req.body.email,
        }),
      });
      //   console.log('api response', response);
      const json = await response.json();
      //   console.log('api json', json);
      res.json(json);
    } catch (e) {
      // console.log('api error', e);
      res.json({
        message: 'network error',
        success: false,
      });
    }
  });

export default handler;
