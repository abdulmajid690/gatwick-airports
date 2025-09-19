import React from "react";
import Image from "next/image";
import Link from "next/link";

// import image
import carParking from "@/common/images/car-parking.png";
import singleCar from "@/common/images/single-car-park.png";

const FindBestParking = () => {
  return (
    <div className="best-parking-container max-w-[1280px] bg-[url('/bg-group.png')] bg-cover flex 1200:flex-row flex-col items-center mx-auto 1200:pl-10 pl-0 md:py-20 py-10 md:mt-0 mt-10">
      <div className="image flex-1 relative z-[2] 1200:left-[10px] left-0 md:ml-0 ml-5">
        <Image
          src={carParking}
          alt="car parking image"
          className="1200:w-full sm:w-4/5 w-[90%] mr-auto"
        />
        <div className="absolute-small-image absolute z-[2] 1200:bottom-[-18%] bottom-[-12%] 1200:right-[-20%] right-[2%]">
          <Image
            src={singleCar}
            alt="single car image"
            className="sm:w-[55%] w-[45%] ml-auto"
          />
        </div>
      </div>
      <div className="best-parking-content flex-[1.2_1_0%] bg-secondary sm:text-left text-justify py-10 md:px-10 px-5 relative 1200:mt-0 mt-[150px]">
        <p className="sm:w-[90%] w-full mr-auto text-base text-white font-light leading-8">
          Part of the strategy involves finding a suitable parking space, which
          can be taxing at a busy airport such as Gatwick. With millions of
          passengers flying in and out throughout the year, it is almost always
          crowded, leaving hardly any expedient parking spots.
        </p>
        <p className="sm:w-[90%] w-full mr-auto text-base text-white font-light mt-10 leading-8">
          We are here to make sure that such a situation never arises for any
          traveller. Furthermore, we offer you the most suitable parking option
          at cost-effective rates right here with{" "}
          <Link
            className="text-primary"
            href="/gatwick-airport-meet-and-greet-parking"
            target="_blank"
          >
            Gatwick Airport Meet and Greet Parking.
          </Link>{" "}
          Your trip doesn’t necessarily have to be nerve-wracking and full of
          interferences, it can be calm and pleasant by utilizing our quality
          services.
        </p>
        <div className="1200:w-4/6 w-full mx-auto">
          <h3 className="sm:text-[18px] text-[16px] text-white font-semibold italic mt-5">
            Find the best option according to your level of comfort, and book
            now!
          </h3>
        </div>
      </div>
    </div>
  );
};

export default FindBestParking;
