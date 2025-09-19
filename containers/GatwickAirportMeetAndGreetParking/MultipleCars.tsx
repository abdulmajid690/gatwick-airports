import React from "react";

const MultipleCars = () => {
  return (
    <div className="gatwick-airport-meet-and-greet max-w-[1280px] mx-auto md:px-10 px-5 py-20">
      <div className="wrapper flex lg:flex-row flex-col items-center justify-between">
        <div className="content flex-[1.5_1_0%] sm:text-left text-justify">
          <p className="small:text-[15px] text-sm leading-9">
            If you have finalised the places you wish to tour and are ready to
            fly out from Gatwick airport, then you must contemplate your parking
            situation. Often you may not get the desired parking space.
          </p>
          <p className="small:text-[15px] text-sm leading-9">
            In these exasperating circumstances, you can find solace through our
            parking services. We cater to all your travelling requirements and
            make your journey less troublesome. With Gatwick Airport Meet and
            Greet Parking, you can have complete peace of mind as a professional
            driver takes care of the whole procedure.
          </p>
          <div className="top-spaces mt-10">
            <p className="small:text-[15px] text-sm leading-9">
              You can sit back and relax for the remainder of your journey as
              you do not have to worry about leaving your car behind for the
              period that you are away.
            </p>
            <p className="small:text-[18px] text-[15px] italic mt-5 font-medium">
              The following steps are how you must proceed after opting for Meet
              and Greet
            </p>
          </div>
        </div>
        <div className="lg:flex-1 flex-auto bg-[url('/three-cars-and-man.png')] bg-cover bg-no-repeat lg:w-full sm:w-[480px] w-full sm:h-[544px] h-[400px] relative lg:right-[-40px] small:right-[-300px] right-0 lg:mt-0 mt-10"></div>
      </div>
    </div>
  );
};

export default MultipleCars;
