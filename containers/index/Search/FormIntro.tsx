import React from "react";

interface FormIntoProps {
  top?: string;
  mid?: string;
  end?: string;
  description?: string;
}

const FormIntro = ({ top, mid, end, description }: FormIntoProps) => {
  return (
    <div className="form-intro md:block hidden">
      <h1 className="lg:text-6xl md:text-4xl small:text-3xl text-2xl text-white font-bold mt-4">
        {top}
      </h1>
      <h1 className="lg:text-6xl md:text-4xl small:text-3xl text-2xl text-white font-bold mt-4">
        {mid}
      </h1>
      <h1 className="lg:text-6xl md:text-4xl small:text-3xl text-2xl text-white font-bold mt-4">
        {end}
      </h1>
      <div className="white-underline w-1/2 h-[5px] shadow-[0_3px_6px_#0000007A] bg-white mr-auto my-6"></div>
      <p className="text-base text-white font-light">{description}</p>
    </div>
  );
};

export default FormIntro;
