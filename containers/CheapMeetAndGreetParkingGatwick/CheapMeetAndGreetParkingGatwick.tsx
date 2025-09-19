import React from "react";
import CarParkingArea from "./CarParkingArea";
import MultipleCars from "./MultipleCars";

const GatwickCheapParking = () => {
  return (
    <div className="cheap-container max-w-[1280px] mx-auto bg-[url('/world-map.png')] bg-contain bg-no-repeat bg-center">
      <MultipleCars />
      <CarParkingArea />
    </div>
  );
};

export default GatwickCheapParking;
