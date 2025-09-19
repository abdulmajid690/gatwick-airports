import nc from 'next-connect';
import cors from 'cors';
import {NextApiRequest, NextApiResponse} from 'next';
import domainUrl from '../../common/config/domainUrl';
import gateway from '../../common/libs/gateway';

const handler = nc()
  // use connect based middleware
  .use(cors())
  .post(async (req: NextApiRequest, res: NextApiResponse) => {
    try {
      const signature = gateway.hostedRequest(req.body);
      res.json({signature});
    } catch (e: any) {
      res.json({signature: ''});
    }
  });

export default handler;
