import React from "react";
import Image from "next/image";
import Link from "next/link";

// import multiple cars
import parkingArea from "@/common/images/reserve-car.png";

const CarParkingArea = () => {
  return (
    <div className="gatwick-airport-meet-and-greet max-w-[1280px] mx-auto md:px-10 px-5 py-20 relative">
      <div className="wrapper flex lg:flex-row flex-col-reverse items-center justify-between">
        <div className="lg:flex-1 flex-auto bg-[url('/car-parking-reserve.png')] bg-contain bg-no-repeat lg:w-full sm:w-[480px] w-full sm:h-[544px] h-[400px] relative lg:left-[-40px] small:left-[-300px] left-0 lg:mt-0 mt-10"></div>
        <div className="content flex-[1.5_1_0%] sm:text-right text-justify">
          <h2 className="small:text-4xl text-3xl text-secondary font-semibold sm:w-[70%] w-full ml-auto">
            <span className="text-primary">HOW </span> IT WORKS:
          </h2>
          <p className="small:text-[15px] text-sm leading-9 mt-3">
            Upon arriving, you must give your keys to the chauffeur, who will
            fulfil the duty of securely parking your vehicle. Whereas, you can
            continue heading toward the terminal. It is only a short walk away
            so you do not have to ride the shuttle bus.
          </p>
          <div className="top-spaces mt-[50px]">
            <p className="small:text-[15px] text-sm leading-9 mt-3">
              After you come back from your trip, collect your luggage and walk
              to the designated spot. The driver will duly return your keys and
              you can commence your drive back home. When it comes to saving
              time and effort, you will find no better choice than the{" "}
              <Link className="text-primary" href="/" target="_self">
                Gatwick Airport Meet and Greet
              </Link>{" "}
              service. Moreover, it is not a costly facility, and therefore does
              not require you to go over your budget limit .
            </p>
            <p className="small:text-[15px] text-sm leading-9 mt-8">
              Whether you are planning to stay abroad for a long time or are due
              to return home in a hurry, you can benefit from our facilities. We
              hold your needs above all else and do our utmost to ensure your
              journey begins without any hindrances. Indeed, everyone wishes to
              have a trip without any concerns along the way.
            </p>
            <p className="small:text-[15px] text-sm leading-9 mt-3">
              If you choose to place your trust in our services, your
              expectations will surely be met as we understand the various
              troubles you face while going out of the country. So do not
              complicate the travel plans when they can become easy with one
              quick step of reservation. We keep our booking procedure as
              instantaneous and simple as possible for travellers.
            </p>
            <p className="small:text-[18px] text-[15px] italic mt-5 font-medium">
              Book with us now and have a delightful trip at a very reasonable
              rate!{" "}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarParkingArea;
