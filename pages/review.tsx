import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import fetchReview from "../common/libs/fetchReview";
import { NextApiRequest } from "next";
import apiKey from "../common/config/apiKey";
import dynamic from "next/dynamic";
import Loader from "../common/Components/Loader/Loader";
import ShowReviewError from "../common/Components/ShowReviewError/ShowReviewError";

const CreateReview = dynamic(
  import("../containers/CreateReview/CreateReview"),
  {
    loading: () => <Loader />,
    ssr: false,
  }
);

interface ReviewProps {
  bookingDetail: any;
}

const Review = ({ bookingDetail }: ReviewProps) => {
  const { query } = useRouter();

  if (!bookingDetail.success) {
    return (
      <ShowReviewError
        message={bookingDetail.errors}
        description="Invalid reference number"
      />
    );
  }

  return (
    <>
      {bookingDetail.success && (
        <CreateReview bookingDetail={bookingDetail.data} />
      )}
    </>
  );
};

export async function getServerSideProps({ query }: NextApiRequest) {
  const bookingDetail = await fetchReview({
    key: apiKey,
    reference: query.Reference,
  });

  return {
    props: {
      bookingDetail,
    },
  };
}

export default Review;
