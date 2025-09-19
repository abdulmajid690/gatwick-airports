import React, { useState } from "react";
import { useCollapse } from "react-collapsed";
import { GoChevronDown } from "react-icons/go";

interface SingleAccordionProps {
  title: string;
  description: string;
}

const SingleAccordion = ({ title, description }: SingleAccordionProps) => {
  const [active, setActive] = useState(false);
  const [space, setSpace] = useState("");

  if (active) {
    setTimeout(() => {
      setSpace("p-5");
    }, 650);
  }

  const { getCollapseProps, getToggleProps } = useCollapse({
    isExpanded: active,
    duration: 300,
  });

  const handleToggle = () => {
    setActive(!active);
  };

  return (
    <div className="single-accordion w-3/5 mx-auto shadow-[0_0px_5px_#00000029] bg-default rounded mt-10 max-md:w-[98%]">
      <div
        className={
          active
            ? "accordion-title sm:flex items-center justify-between grid grid-cols-[1fr_40px] shadow-[0_3px_9px_#00000029] p-5 "
            : "accordion-title sm:flex items-center justify-between grid grid-cols-[1fr_40px] p-5 "
        }
        {...getToggleProps({ onClick: handleToggle })}
      >
        <h3 className="md:text-[18px] text-base text-primary font-semibold flex items-center">
          {title}
        </h3>
        <div
          className={
            active
              ? "icon bg-primary flex items-center justify-center w-[40px] h-[40px] rounded-[50%] transition-all duration-[500ms]"
              : "icon bg-primary flex items-center justify-center w-[40px] h-[40px] rounded-[50%] transition-all duration-[500ms] rotate-[-90deg]"
          }
        >
          <GoChevronDown className="text-2xl text-white pt-[3px] pr-[1px]" />
        </div>
      </div>
      <div className="content " {...getCollapseProps()}>
        <div className="p-4">
          <p className="md:text-[16px] text-[14px] leading-9">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default SingleAccordion;
