export async function getServerSideProps({ query }) {
  let updateQuery = {
    ...query,
    transactionID: query?.transactionreference,
    paymentMethod: "Trustpayment",
  };

  return {
    redirect: {
      permanent: false,
      destination: `/success?${new URLSearchParams(updateQuery)}`,
    },
  };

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
