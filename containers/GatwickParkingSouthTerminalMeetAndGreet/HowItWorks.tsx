import React from "react";
import Image from "next/image";
import Link from "next/link";

// import multiple cars
import parkingArea from "@/common/images/parking-steps.png";
import switchImage from "@/common/images/switch-image.png";

const HowItWorks = () => {
  return (
    <div className="gatwick-airport-meet-and-greet max-w-[1280px] mx-auto md:px-10 px-5 py-20 relative">
      <div className="wrapper flex lg:flex-row flex-col-reverse items-center justify-between">
        <div className="lg:flex-1 flex-auto bg-[url('/car-stand-on-parking.png')] bg-contain bg-no-repeat lg:w-full sm:w-[480px] w-full sm:h-[544px] h-[400px] relative lg:left-[-40px] small:left-[-300px] left-0 lg:mt-0 mt-10"></div>
        <div className="content flex-[1.5_1_0%] sm:text-right text-justify">
          <h2 className="small:text-4xl text-3xl text-secondary font-semibold sm:w-[70%] w-full ml-auto">
            <span className="text-primary">HOW </span> IT WORKS:
          </h2>
          <p className="small:text-[15px] text-sm leading-9 mt-3">
            Upon your arrival, you will be met by a professional driver to whom
            you can hand over your keys. The driver will securely park your car
            and you may head towards the south terminal. The distance between
            the car park and the terminal is a mere short walk away, therefore,
            there is no need to board the shuttle bus
          </p>
          <p className="small:text-[15px] text-sm leading-9 mt-5">
            Once you return, the driver will be waiting for you at the assigned
            place with your keys. You can then start your journey back home.
          </p>
          <div className="top-spaces mt-[50px]">
            <p className="small:text-[15px] text-sm leading-9 mt-3">
              Reasons to choose Gatwick Parking South Terminal Meet and Greet
              service:
            </p>
            <ul className="toggle-content-lists py-3">
              <li className="small:text-[15px] text-sm leading-9 flex items-center justify-end mb-3">
                A professional driver will handle all the work
                <Image
                  src={switchImage}
                  alt="switch image"
                  className="w-[20px] ml-2"
                />
              </li>
              <li className="small:text-[15px] text-sm leading-9 flex items-center justify-end mb-3">
                You can save valuable time and arrive at the check-in point
                without meeting any obstacles.
                <Image
                  src={switchImage}
                  alt="switch image"
                  className="w-[20px] ml-2"
                />
              </li>
              <li className="small:text-[15px] text-sm leading-9 flex items-center justify-end mb-3">
                You do not need to wait for the shuttle bus to transfer you to
                the terminal
                <Image
                  src={switchImage}
                  alt="switch image"
                  className="w-[20px] ml-2"
                />
              </li>
              <li className="small:text-[15px] text-sm leading-9 flex items-center justify-end mb-3">
                There is no stress involved regarding overspending your budget
                <Image
                  src={switchImage}
                  alt="switch image"
                  className="w-[20px] ml-2"
                />
              </li>
            </ul>
            <p className="small:text-[15px] text-sm leading-9 mt-8">
              In terms of meeting all your parking needs, our facilities are
              surely a great choice. We assure you of quality amenities that
              will make your trip hassle-free. You can focus on enjoying your
              journey knowing that your car is safely parked while you are out
              of the county. Do not worry if your flight is not going to take
              off from the South terminal,
            </p>
            <p className="small:text-[15px] text-sm leading-9 mt-3">
              As there is the option of the{" "}
              <Link
                className="text-primary"
                href="/gatwick-meet-and-greet-parking-north-terminal"
                target="_blank"
              >
                Gatwick Meet and Greet North Terminal
              </Link>{" "}
              service available as well. It is just as suitable and inexpensive.
              We comprehend your concerns and offer you the most comfortable and
              budget-friendly parking choices imaginable. Simplify your life and
              book with us right away.
            </p>
            <h4 className="sm:text-[18px] text-[16px] font-medium italic mt-5">
              !Have the pleasure of a wonderful trip at the lowest of rates by
              booking with us!
            </h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
