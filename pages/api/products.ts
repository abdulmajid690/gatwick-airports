import type {NextApiRequest, NextApiResponse} from 'next';
import apiUrl from '../../common/config/apiUrl';

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const response = await fetch(
      `${apiUrl}/products?${new URLSearchParams(req.body)}`,
      {
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
      },
    );
    // console.log('response products', response)
    const json = await response.json();
    // console.log('json', json)
    res.json(json);
  } catch (e: any) {
    return res.json({
      success: false,
      message: 'network error',
    });
  }
};
export default handler;
