import React from "react";
import Image from "next/image";

import img from "../../images/footer-logo.png";
export default function LogoWrapper() {
  return (
    <div className="logo-wrapper flex-1 lg:mt-0 mt-5">
      <div className="logo">
        <Image src={img} width={200} height={100} alt="footer logo" />
      </div>
      <div className="content mt-5">
        <p className="text-white small:text-base text-sm">
          Worry not, traveller, because whether you are flying out on a business
          trip or a holiday, solo or with family, we have the most affordable
          and convenient parking space for you at Gatwick airport.
        </p>
      </div>
    </div>
  );
}
