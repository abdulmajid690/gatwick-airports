import React from "react";
import MultipleCars from "./MultipleCars";
import CarParkingArea from "./CarParkingArea";

const GatwickAirportMeetAndGreet = () => {
  return (
    <div className="cheap-container max-w-[1280px] mx-auto bg-[url('/world-map.png')] bg-contain bg-no-repeat bg-center">
      <MultipleCars />
      <CarParkingArea />
    </div>
  );
};

export default GatwickAirportMeetAndGreet;
