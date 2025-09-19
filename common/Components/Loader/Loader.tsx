import React from "react";
import { ColorRing } from "react-loader-spinner";

const Loader = () => {
  return (
    <div className="loader-container max-w-[1280px] mx-auto md:px-10 px-5 py-[100px] flex justify-center">
      <ColorRing
        visible={true}
        height="120"
        width="120"
        ariaLabel="blocks-loading"
        wrapperStyle={{}}
        wrapperClass="blocks-wrapper"
        colors={["#F68F27", "#F68F27", "#F68F27", "#F68F27", "#F68F27"]}
      />
    </div>
  );
};

export default Loader;
