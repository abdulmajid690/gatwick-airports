import bodyParser from "body-parser";
import { promisify } from "util";
const getBody = promisify(bodyParser.urlencoded());

// import ErrorPage from "../common/Components/ErrorPage/Errorpage";

export async function getServerSideProps({ query, req, res }) {
  if (req.method === "POST") {
    await getBody(req, res);

    // console.log(req.body, "request from talksolution");
    if (req.body?.ekashu_auth_result === "success") {
      let updateQuery = {
        ...query,
        transactionID: req.body.ekashu_transaction_id,
        paymentMethod: "TalkSolution",
      };

      return {
        redirect: {
          permanent: false,
          destination: `/success?${new URLSearchParams(updateQuery)}`,
        },
      };
    }
  }
  return {
    props: {},
  };
}

export default function Details() {
  return (
    <h1>error</h1>
    // <ErrorPage
    //   message={"Something went wrong please contact the support team"}
    // />
  );
}
