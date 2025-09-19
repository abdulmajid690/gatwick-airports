import React from "react";

const Content = () => {
  return (
    <div className="gatwick-airport-meet-and-greet max-w-[1280px] mx-auto md:px-10 px-5 py-20">
      <div className="wrapper flex lg:flex-row flex-col items-center justify-between">
        <div className="content flex-[1.5_1_0%] sm:text-left text-justify">
          <p className="small:text-[15px] text-sm leading-9">
            The reasons for travelling out of the country are plenty, and they
            are all valid. So if your verdict is final and you are going to
            catch your flight from Gatwick airport, then you may face a few
            deterrents along the way.
          </p>
          <p className="small:text-[15px] text-sm leading-9 mt-5">
            Gatwick airport is one of the most congested airports in the UK as
            over 50 million passengers are travelling in and out of the country
            during the entire year. When flying out from the North Terminal,
            there are many aggravations involved on the way to your destination,
            and finding a parking space of your inclination can also be one of
            them. In both the peak season and off-season, you are likely to
            struggle to locate an appropriate parking spot at a low cost.
          </p>
          <div className="top-spaces mt-10">
            <p className="small:text-[15px] text-sm leading-9">
              If such a state of affairs arises, then do not dread it, as there
              is an applicable solution for all your problems with the Gatwick
              Meet and Greet parking North Terminal service. When it comes to
              luxury and consistency, there is no better option. It will save
              time and energy, which you can then utilise elsewhere according to
              your preference. You do not need to worry about parking as a
              professional driver will handle it for you. So, all you have to do
              is make your way to the terminal and arrive at the check-in point.
            </p>
          </div>
        </div>
        <div className="lg:flex-1 flex-auto bg-[url('/single-man-car-parking.png')] bg-cover bg-no-repeat lg:w-full sm:w-[480px] w-full sm:h-[544px] h-[400px] relative lg:right-[-40px] small:right-[-300px] right-0 lg:mt-0 mt-10"></div>
      </div>
    </div>
  );
};

export default Content;
