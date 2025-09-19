import nc from "next-connect";
import cors from "cors";
import apiUrl from "../../common/config/apiUrl";
import { NextApiRequest, NextApiResponse } from "next";

const handler = nc()
  // use connect based middleware
  .use(cors())
  .post(async (req: NextApiRequest, res: NextApiResponse) => {
    try {
      const response = await fetch(
        `${apiUrl}/bookings/fetchWorldpaySessionDetails`,
        {
          headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
          },
          method: "POST",
          body: JSON.stringify(req.body),
        }
      );
      const json = await response.json();
      res.json(json);
    } catch (e) {
      console.log(e, "error in fetch session");
      res.json({
        message: "network error",
        success: false,
      });
    }
  });

export default handler;
