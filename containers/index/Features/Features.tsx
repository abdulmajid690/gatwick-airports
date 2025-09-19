import Image from "next/image";
import React from "react";
import Link from "next/link";

//import images
import parking from "@/common/images/parking.png";
import toggle from "@/common/images/switch-image.png";

const Features = () => {
  return (
    <div className="max-w-[1280px] flex items-center mx-auto md:px-10 px-5 md:py-10 py-0">
      <div className="wrapper bg-[url('/world-map.png')] small:bg-cover bg-contain py-10">
        <p className="text-[18px] small:text-left text-center">
          Parking has never been this easy! By reserving with us, you will enjoy
          the following benefits:
        </p>
        <div className="options-container flex md:flex-row flex-col justify-between py-5">
          <ul className="switch-options flex-1">
            <li className="text-base mt-6 flex items-center">
              <Image src={toggle} alt="parking" className="mr-2 w-[20px]" />
              Simple and quick booking procedure
            </li>
            <li className="text-base mt-6 flex items-center">
              <Image src={toggle} alt="parking" className="mr-2 w-[20px]" />
              Affordable rates
            </li>
            <li className="text-base mt-6 flex items-center">
              <Image src={toggle} alt="parking" className="mr-2 w-[20px]" />
              Comfort and ease
            </li>
            <li className="text-base mt-6 flex items-center">
              <Image src={toggle} alt="parking" className="mr-2 w-[20px]" />
              professional and reliable services
            </li>
            <li className="text-base mt-6 flex items-center">
              <Image src={toggle} alt="parking" className="mr-2 w-[20px]" />
              Guaranteed Customer Satisfaction
            </li>
          </ul>
          <div className="image flex-1 md:mt-0 mt-5">
            <Image src={parking} alt="parking" className="md:w-[80%] w-full" />
          </div>
        </div>
        <div className="meet-and-greet-content md:mt-0 mt-5">
          <h2 className="small:text-3xl text-[22px] text-primary font-semibold">
            Gatwick Airport{" "}
            <span className="text-secondary">Meet and Greet</span> Parking
          </h2>
          <p className="text-base font-light mt-3 leading-10 sm:text-left text-justify">
            By selecting our steadfast services, all you have to do is drive up
            to the staff and hand over your keys to a professional driver.
            Whereupon, the driver will take full responsibility for parking your
            vehicle securely in the car park. You can take a short stroll toward
            the terminal, as it is nearby. Once you come back from your tour
            abroad and have retrieved your luggage, you will find the driver
            waiting for you at the designated meeting point with your keys. You
            can commence your journey back home without any further delay.
          </p>
          <p className="text-base font-light mt-3 leading-10 sm:text-left text-justify">
            Go ahead and take full advantage of the{" "}
            <Link
              className="text-primary"
              href="/cheap-meet-and-greet-parking-gatwick"
              target="_blank"
            >
              Cheap Meet and Greet Parking Gatwick
            </Link>{" "}
            facility right now.
          </p>
          <p className="text-base font-light mt-7 leading-10 sm:text-left text-justify">
            Your priority of saving valuable time is attainable with the Gatwick
            Airport Meet and Greet Parking service.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Features;
