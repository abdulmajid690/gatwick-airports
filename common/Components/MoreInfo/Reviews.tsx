import React from "react";
import Review from "./Review";
import { ProductObject } from "../../@types/product";

interface ReviewsProps {
  product: ProductObject;
}

function Reviews({ product }: ReviewsProps) {
  return (
    <>
      {product?.reviews ? (
        <div className="review-container flex flex-col px-5">
          {product.reviews.map((review: any, index) => {
            return <Review key={index} review={review} />;
          })}
        </div>
      ) : null}
    </>
  );
}

export default Reviews;
