import React from "react";
import Image from "next/image";
import Link from "next/link";

// import images
import lock from "../../../common/images/lock.png";
import time from "../../../common/images/time.png";
import tag from "../../../common/images/tag.png";
import CarsParking from "@/common/images/cars-parking.png";
import checked from "../../../common/images/checked.png";

const BookingFeature = () => {
  return (
    <>
      <div className="booking-feature-container border-b-[1px] border-[#2e2e2e] pb-5">
        <ul className="feature-items my-5">
          <li className="flex items-center sm:text-base text-sm text-darkGray mb-5">
            <Image src={lock} alt="lock" className="w-[25px] mr-3" />
            Secure payment
          </li>
          <li className="flex items-center sm:text-base text-sm text-darkGray mb-5">
            <Image src={time} alt="time" className="w-[25px] mr-3" />
            All parking lots are carefully{" "}
            <span className="font-bold mx-1">inspected</span>
          </li>
          <li className="flex items-center sm:text-base text-sm text-darkGray mb-5">
            <Image src={tag} alt="tag" className="w-[25px] mr-3" />
            Over <span className="font-bold mx-1">2 million</span> customers
            globally
          </li>
        </ul>
        <Link
          href="/faqs"
          className="sm:text-[18px] text-sm text-primary font-semibold"
        >
          Do you have any questions?
        </Link>
      </div>
      <Image
        src={CarsParking}
        alt="cars parking image"
        className="w-full mt-5"
      />
    </>
  );
};

export default BookingFeature;
