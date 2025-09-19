import React from "react";
import Image from "next/image";

// import multiple cars
import multipleCars from "@/common/images/single-man-car-parking.png";

const Content = () => {
  return (
    <div className="gatwick-airport-meet-and-greet max-w-[1280px] mx-auto md:px-10 px-5 py-20">
      <div className="wrapper flex lg:flex-row flex-col items-center justify-between">
        <div className="content flex-[1.5_1_0%] sm:text-left text-justify">
          <p className="small:text-[15px] text-sm leading-9">
            So, whether you are going overseas by yourself or with family, you
            require an action plan that will help make the trip smooth and
            enjoyable.
          </p>
          <p className="small:text-[15px] text-sm leading-9 mt-5">
            Given that your flight is to take off from Gatwick airport, you are
            going to get stuck in a jam-packed area. There are millions of
            passengers flying out from the South Terminal of Gatwick airport
            every year.
          </p>
          <p className="small:text-[15px] text-sm leading-9">
            It is a very likely possibility that you will not be able to find an
            apt parking spot, which can be frustrating and a cause for unease.
          </p>
          <div className="top-spaces mt-10">
            <p className="small:text-[15px] text-sm leading-9">
              When faced with such a troubling scenario, it is best to remain
              calm, as there is a way to fix your problem. We offer you a
              solution with the Gatwick Parking South Terminal Meet and Greet
              service. It is the most feasible selection for all your parking
              needs while travelling out of the country.
            </p>
          </div>
        </div>
        <div className="lg:flex-1 flex-auto bg-[url('/call-driver.png')] bg-cover bg-no-repeat lg:w-full sm:w-[480px] w-full sm:h-[544px] h-[400px] relative lg:right-[-40px] small:right-[-300px] right-0 lg:mt-0 mt-10"></div>
      </div>
    </div>
  );
};

export default Content;
