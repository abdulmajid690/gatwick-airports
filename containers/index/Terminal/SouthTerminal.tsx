import React from "react";
import Image from "next/image";
import Link from "next/link";

// import images
import rulesparking from "@/common/images/rules-parking.png";

const SouthTerminal = () => {
  return (
    <div className="south-terminal-container flex md:flex-row flex-col-reverse items-center">
      <div className="image flex-[1.11_1_0%]">
        <Image
          src={rulesparking}
          alt="rules parking image"
          className="md:w-4/6 xs:w-4/5 w-full mx-auto"
        />
      </div>
      <div className="content md:my-0 my-5 md:px-10 px-5 py-[60px] bg-primary flex-1 text-right">
        <h3 className="small:text-3xl text-[25px] text-white font-semibold mb-5">
          South Terminal
        </h3>
        <p className="text-sm text-white leading-10">
          In case your flight is ready to take off from the South Terminal, you
          require leaving your vehicle near that location. If you are in a rush
          and do not wish to get involved in the parking process, simply leave
          it to a professional driver with the{" "}
          <Link
            className="text-secondary"
            href="/gatwick-parking-south-terminal-meet-and-greet"
            target="_blank"
          >
            Gatwick Parking South Terminal Meet and Greet
          </Link>{" "}
          service. Meanwhile, you can walk to the terminal which is nearby. It
          is as easy as it sounds!
        </p>
        <p className="text-base text-white leading-10 italic mt-4 w-4/6 ml-auto">
          You can leave behind your concerns about parking by booking with us!
        </p>
      </div>
    </div>
  );
};

export default SouthTerminal;
