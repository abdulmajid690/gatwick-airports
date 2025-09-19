import React from "react";

interface ReviewProps {
  review: any;
}

const Review = ({ review }: ReviewProps) => {
  return (
    <div className="single-review p-3 shadow-[0_0px_6px_#00000029] mt-5 rounded-sm">
      <div className="head flex items-center mb-2">
        <div className="name flex-1">
          <h4 className="lg:text-[18px] md:text-base text-sm text-primary font-semibold capitalize">
            {review.fullname}
          </h4>
        </div>
        <div className="rating flex-[1_1_0%] text-secondary md:text-base text-sm">
          <p>{parseFloat(review.overall)} out of 5</p>
        </div>
      </div>
      <div className="review md:text-base text-sm text-secondSecondary mb-3">
        {review.comments}
      </div>
      <div className="date">
        <p className="text-sm text-secondary">
          Publish On: {review.publish_date}
        </p>
      </div>
    </div>
  );
};

export default Review;
