import React from "react";
import Link from "next/link";

const CarParkingArea = () => {
  return (
    <div className="parking-area-container max-w-[1280px] mx-auto md:px-10 px-5 py-20">
      <div className="wrapper flex lg:flex-row flex-col-reverse items-center justify-between">
        <div className="lg:flex-1 flex-auto bg-[url('/car-parking-area.png')] bg-contain bg-no-repeat lg:w-full sm:w-[480px] w-full sm:h-[544px] h-[400px] relative lg:left-[-40px] small:left-[-300px] left-0 lg:mt-0 mt-10"></div>
        <div className="content flex-[1.5_1_0%] sm:text-right text-justify">
          <h2 className="small:text-4xl text-3xl text-secondary font-semibold sm:w-[70%] w-full ml-auto">
            <span className="text-primary">HOW TO PROCEED</span> ONCE YOU ARRIVE
          </h2>
          <p className="small:text-[15px] text-sm leading-9 mt-3">
            You must give your keys to the professional driver who will handle
            the obligation of parking your vehicle. Then you can continue
            walking to the terminal which is close by. You can skip the transfer
            bus step and save time
          </p>
          <div className="top-spaces mt-[50px]">
            <h2 className="small:text-4xl text-3xl text-secondary font-semibold sm:w-[70%] w-full ml-auto">
              <span className="text-primary">WHAT TO DO ONCE</span> YOU RETURN
            </h2>
            <p className="small:text-[15px] text-sm leading-9 mt-3">
              After you have collected your luggage, you can make your way to
              the meeting spot. You will find the driver waiting for you with
              your keys. Have a safe drive back home. Truly, in the aspects of
              comfort and effortlessness, you will find no superior choice to
              <Link
                className="text-primary ml-1"
                href="/gatwick-airport-meet-and-greet-parking"
                target="_blank"
              >
                Meet and Greet
              </Link>
              . Most people have a budget set for their expenses when they are
              going out of the country. You may be working with a strict
              financial plan and cannot even consider paying a high cost for
              parking. In those circumstances, you can put your faith in our
              services to provide you with a Cheap Meet and Greet Parking
              Gatwick option.
            </p>
            <p className="small:text-[15px] text-sm leading-9 mt-8">
              By selecting our services, you will find that parking at{" "}
              <Link
                className="text-primary"
                href="https://en.wikipedia.org/wiki/Gatwick_Airport"
                target="_blank"
              >
                Gatwick airport
              </Link>{" "}
              does not have to be as complex as it seems. Relief yourself from
              the plights of travelling to foreign countries and remain calm on
              your journey ahead. You deserve to have a tour abroad that does
              not put a strain on your wallet and we can make that happen.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarParkingArea;
