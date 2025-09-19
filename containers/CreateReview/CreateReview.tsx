import React, { useEffect, useState } from "react";
import BookingDetails from "./BookingDetails";
import ReviewForm from "./ReviewForm";

interface CreateReviewProps {
  bookingDetail: any;
}

const CreateReview = ({ bookingDetail }: CreateReviewProps) => {
  return (
    <div className="create-review-container max-w-[1280px] mx-auto px-10 py-10 max-md:px-5">
      <div className="review-title flex justify-center">
        <h1 className="lg:text-5xl sm:text-4xl text-3xl text-primary font-semibold">
          Leave a review
        </h1>
      </div>
      <BookingDetails bookingDetail={bookingDetail} />
      <ReviewForm bookingDetail={bookingDetail} />
    </div>
  );
};

export default CreateReview;
