import React from "react";
import SouthTerminal from "./SouthTerminal";
import NorthTerminal from "./NorthTerminal";

const Terminal = () => {
  return (
    <div className="terminal-container max-w-[1280px] mx-auto md:py-10 py-5">
      <div className="title text-center md:px-10 px-5">
        <h2 className="lg:text-6xl md:text-5xl small:text-4xl text-[25px] text-primary font-bold">
          TERMINALS AT <span className="text-secondary">GATWICK</span>
        </h2>
        <h2 className="lg:text-6xl md:text-5xl small:text-4xl text-[25px] text-secondary font-bold mt-2">
          AIRPORT
        </h2>
        <div className="underline bg-primary md:w-3/12 w-5/12 h-[5px] mx-auto md:mt-2 mt-5"></div>
        <p className="text-base mt-3 leading-8">
          Gatwick Airport has two terminals, the North Terminal and the South
          Terminal. You have the following parking services available at both
          terminals.
        </p>
      </div>
      <NorthTerminal />
      <SouthTerminal />
    </div>
  );
};

export default Terminal;
