import React, { useContext } from 'react';
import InputField from '../InputField/InputField';
import { LoginContext } from '../../../context/loginContext';
import { ColorRing } from "react-loader-spinner";
const SearchEmailWithMobileAndReg_no = () => {
  const {
    emailAndNumber,
    errors,
    handleEmailChange,
    submitEmailWithMobileOrRegNumber,
    isLoadEmail
  } = useContext(LoginContext);

  return (
    <form onSubmit={submitEmailWithMobileOrRegNumber} className="flex-1 md:pl-5 md:mt-0 mt-4 " >
      <h3 className="text-secondary text-[16px] mb-4 md:text-[20px]">Search Booking by Email Address.</h3>
      <InputField
        type="email"
        label="Email Address *"
        name="emailAddress"
        state={emailAndNumber.emailAddress}
        setState={handleEmailChange}
        error={errors.emailAddressError}
      />
      <InputField
        type="text"
        label="Mobile or Vehicle Reg Number *"
        name="vehicleOrReg_no"
        state={emailAndNumber.vehicleOrReg_no}
        setState={handleEmailChange}
        error={errors.vehicleOrReg_noError}
      />
      <div className="mt-4">
      <button type="submit" className="bg-secondary text-white h-[55px] w-[200px] text-lg capitalized rounded-md flex justify-center items-center">
        {isLoadEmail ? (
          <ColorRing
            visible={true}
            height="45"
            width="45"
            ariaLabel="vortex-loading"
            wrapperStyle={{}} 
            wrapperClass="vortex-wrapper" 
            colors={["#fff", "#fff", "#fff", "#fff", "#fff"]}
          />
        ) : (
          "Search Booking(s)"
        )}
        </button>
      </div>
    </form>
  );
};

export default SearchEmailWithMobileAndReg_no;
