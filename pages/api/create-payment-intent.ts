import nc from "next-connect";
import cors from "cors";
import apiUrl from "../../common/config/apiUrl";
import { NextApiRequest, NextApiResponse } from "next";

const handler = nc()
  // use connect based middleware
  .use(cors())
  .post(async (req: NextApiRequest, res: NextApiResponse) => {
    fetch(`${apiUrl}/stripe/paymentIntent/create`, {
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      method: "POST",
      body: JSON.stringify(req.body),
    })
      .then((response) => {
        // console.log(response, "then");
        if (response.status === 200) {
          return response.json();
        } else {
          res.json({
            success: false,
            message: "network error",
          });
        }
      })
      .then((json) => {
        // console.log(json?.errors, "true");
        if (json.success === true) {
          res.json(json);
        } else {
          res.json({
            success: false,
            message: json.errors ? json.errors : json.message,
          });
        }
      })
      .catch((error) => {
        // console.log(error, "false");
        res.json({
          success: false,
          message: error.message,
        });
      });
  });

export default handler;
