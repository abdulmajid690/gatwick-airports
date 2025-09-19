import React from "react";
import { GetServerSidePropsContext } from "next";
import updatePayment from "../common/libs/updatePayment";
import BookingConfirm from "../containers/BookingConfirm/BookingConfirm";
import Seo from "@/common/Components/Seo/Seo";

interface SuccessProps {
  booking: any;
  seo: Record<string, string>;
}

export default function success({ booking, seo }: SuccessProps) {
  return (
    <>
      <Seo title={seo.title} />
      <div>
        {booking?.data?.length > 0 && (
          <BookingConfirm bookingDetails={booking?.data} />
        )}
      </div>
    </>
  );
}

export async function getServerSideProps({ query }: GetServerSidePropsContext) {
  const booking = await updatePayment(query);

  return {
    props: {
      seo: {
        title: "Success Page | Meet and Greet Gatwick",
      },
      booking,
    },
  };
}
