import React from "react";
import Image from "next/image";
import Link from "next/link";

// import images
import parkingBuilding from "@/common/images/parking-building.png";

const NorthTerminal = () => {
  return (
    <div className="north-terminal-container flex md:flex-row flex-col items-center md:mt-20 mt-10 md:pr-10 pr-0">
      <div className="content md:px-10 px-5 py-[60px] bg-secondary flex-1">
        <h3 className="small:text-3xl text-[25px] text-white font-semibold mb-5">
          North Terminal
        </h3>
        <p className="text-sm text-white leading-10">
          If your flight is scheduled to fly out of the North Terminal, then you
          are hoping to park your car as close to the terminal as possible. You
          have to catch your flight on time and therefore do not wish to wait
          for the shuttle bus. All that is possible with the{" "}
          <Link
            className="text-primary"
            href="/gatwick-meet-and-greet-parking-north-terminal"
            target="_blank"
          >
            Gatwick Meet and Greet parking North Terminal
          </Link>{" "}
          service. Just give your keys to the chauffeur, who will take care of
          the parking task, while you head straight to the terminal. It is a
          short walk away and gives rapid access to the check-in point.
        </p>
      </div>
      <div className="image flex-[1.11_1_0%] md:mt-0 mt-5 md:px-0 px-5">
        <Image
          src={parkingBuilding}
          alt="parking building"
          className="md:w-4/6 xs:w-4/5 w-full mx-auto"
        />
      </div>
    </div>
  );
};

export default NorthTerminal;
