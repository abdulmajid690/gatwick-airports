import React from "react";
import Content from "./Content";
import HowItWorks from "./HowItWorks";

const GatwickMeetAndGreetNorthTerminal = () => {
  return (
    <div className="cheap-container max-w-[1280px] mx-auto bg-[url('/world-map.png')] bg-contain bg-no-repeat bg-center">
      <Content />
      <HowItWorks />
    </div>
  );
};

export default GatwickMeetAndGreetNorthTerminal;
