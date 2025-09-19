import React from "react";
import apiKey from "../common/config/apiKey";
import fetchWorldpaySessionDetails from "../common/libs/fetchWorldpaySessionDetails";
import ErrorPage from "@/common/Components/ErrorPage/ErrorPage";
import { NextApiRequest } from "next";

interface SSRProps {
  query: Record<string, string>;
  req: NextApiRequest;
}

interface ProcessProps {
  status: string;
  query: any;
}

const WorldpayBookingConfirmation = ({ query, status }: ProcessProps) => {
  return (
    <ErrorPage
      message={`Something went wrong please contact the support team. Your booking reference is ${query?.reference_no}`}
      description=""
    />
  );
};

export async function getServerSideProps({ query, req }: SSRProps) {
  let status = "";

  try {
    let response = await fetchWorldpaySessionDetails({
      key: apiKey,
      multi_mode_reference_no: query?.bookingReference,
      // @ts-nocheck
      reference_no: query?.reference_no.split(","),
      sessionId: query?.sessionId,
    });
    // console.log("response", response);

    let url = "";

    let transactionState = response?.hostedSessionStatus?.transactionState;
    if (transactionState.transactionState === "SUCCESS") {
      url = "success";
    } else if (transactionState.transactionState === "FAILED") {
      url = "error";
    } else {
      url = "error";
    }
    return {
      redirect: {
        permanent: false,
        destination: `/${url}?${new URLSearchParams({
          multi_mode_reference_no: query.bookingReference as string,
          reference_no: query.reference_no as string,
          bookingReference: query?.bookingReference as string,
          transactionID: transactionState?.id as string,
          paymentMethod: "Worldpay" as string,
        })}`,
      },
    };
  } catch (e: any) {
    status = e?.message;
  }
  return {
    props: {
      status,
      query,
    },
  };
}

export default WorldpayBookingConfirmation;
