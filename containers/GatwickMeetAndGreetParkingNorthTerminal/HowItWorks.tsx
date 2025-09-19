import React from "react";
import Image from "next/image";

// import multiple cars

const HowItWorks = () => {
  return (
    <div className="gatwick-airport-meet-and-greet max-w-[1280px] mx-auto md:px-10 px-5 py-20 relative">
      <div className="wrapper flex lg:flex-row flex-col-reverse items-center justify-between">
        <div className="lg:flex-1 flex-auto bg-[url('/parking-steps.png')] bg-contain bg-no-repeat lg:w-full sm:w-[480px] w-full sm:h-[544px] h-[400px] relative lg:left-[-40px] small:left-[-300px] left-0 lg:mt-0 mt-10"></div>
        <div className="content flex-[1.5_1_0%] sm:text-right text-justify">
          <h2 className="small:text-4xl text-3xl text-secondary font-semibold sm:w-[70%] w-full ml-auto">
            <span className="text-primary">HOW </span> IT WORKS:
          </h2>
          <p className="small:text-[15px] text-sm leading-9 mt-3">
            Simply give your keys to a professional driver, who will park your
            vehicle in the right place. Then you can head over to the north
            terminal which is a short walk away, therefore no transfer is
            required. Upon your return, the driver will be waiting for you with
            your keys at the meeting point. You may then proceed to make your
            journey back home without any further delay. It is truly a swift and
            smooth provision.
          </p>
          <div className="top-spaces mt-[50px]">
            <p className="small:text-[15px] text-sm leading-9 mt-3">
              Often a traveller is met with the problem of having to bear the
              high cost of parking. This is truly a matter of inconvenience as
              it may be over their budget limit.
            </p>
            <p className="small:text-[15px] text-sm leading-9 mt-8">
              Fortunately, by selecting the Gatwick Meet and Greet parking North
              Terminal service, you will find the rates to be well within your
              budget limit.
            </p>
            <p className="small:text-[15px] text-sm leading-9 mt-3">
              There is no need for you to overspend when you can just as easily
              book our parking facilities. Indeed, everyone wishes to enjoy
              cost-effective rates while travelling. Go ahead and book with us
              to have a trouble-free journey.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
