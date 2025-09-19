import React from "react";

const MultipleCars = () => {
  return (
    <div className="multiple-cars-container max-w-[1280px] mx-auto md:px-10 px-5 py-20">
      <div className="wrapper flex lg:flex-row flex-col items-center justify-between">
        <div className="content flex-[1.5_1_0%] sm:text-left text-justify">
          <p className="small:text-[15px] text-sm leading-9">
            When boarding a flight from a lively and crowded airport such as
            Gatwick, there are several hitches that you might meet along the
            way.
          </p>
          <p className="small:text-[15px] text-sm leading-9">
            One of the primary apprehensions for all travellers is searching for
            a decent parking spot at an inexpensive rate. We acknowledge those
            dilemmas and provide you with the most reliable parking options at
            the lowest rates imaginable. Evaluate the cost of various parking
            facilities yourself, so that you can avail of a Cheap Meet and Greet
            Parking Gatwick service.
          </p>
          <div className="top-spaces mt-10">
            <p className="small:text-[15px] text-sm leading-9">
              Regardless of the length of time that you are to stay abroad, you
              can leave your car behind without any distress. Fortunately, the
              procedure for parking is not demanding and exhausting through the
              use of our amenities.
            </p>
            <p className="small:text-[18px] text-[15px] italic mt-5">
              Once you have decided to go for our parking services, you must do
              the following:
            </p>
          </div>
        </div>
        <div className="lg:flex-1 flex-auto bg-[url('/multiple-cars.png')] bg-cover bg-no-repeat lg:w-full sm:w-[480px] w-full sm:h-[544px] h-[400px] relative lg:right-[-40px] small:right-[-300px] right-0 lg:mt-0 mt-10"></div>
      </div>
    </div>
  );
};

export default MultipleCars;
