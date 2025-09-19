import React from "react";

interface ShowErrorProps {
  message: string;
  description: string;
}

const ShowReviewError = ({ message, description }: ShowErrorProps) => {
  return (
    <div className="error-container md:p-20 p-10 flex flex-col items-center">
      <h2 className="lg:text-5xl md:text-4xl sm:text-3xl text-2xl text-secondary font-bold mb-3">
        {message}
      </h2>
      <p className="sm:text-base text-sm text-secondSecondary">{description}</p>
    </div>
  );
};

export default ShowReviewError;
