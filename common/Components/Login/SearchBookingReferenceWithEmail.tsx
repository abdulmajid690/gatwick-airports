import React, { useContext } from 'react';
import InputField from '../InputField/InputField';
import { LoginContext } from '../../../context/loginContext';
import { ColorRing } from "react-loader-spinner";
const SearchBookingReferenceWithEmail = () => {
  const {
    referenceAndEmail,
    errors,
    handleReferenceChange,
    submitReferenceWithEmail,
    isLoad,
  } = useContext(LoginContext);
  return (
    
    <form onSubmit={submitReferenceWithEmail} className="flex-1 border-b md:border-b-0  md:border-r md:pr-5 border-dashed border-[#bbb ] md:pb-0 pb-6	">
      <h3 className="text-primary text-[16px] mb-4 md:text-[20px]">Search Booking By Reference No</h3>
    <InputField
        type="text"
        label="Booking Reference *"
        name="bookingReference"
        state={referenceAndEmail.bookingReference}
        setState={handleReferenceChange}
        error={errors.referenceError}
      />
      <InputField
        type="email"
        label="Email Address *"
        name="email"
        state={referenceAndEmail.email}
        setState={handleReferenceChange}
        error={errors.emailError}
      />
      <div className="mt-4">
        <button type="submit" className="bg-primary text-white h-[55px] w-[200px] text-lg capitalized rounded-md flex justify-center items-center">
        {isLoad ? (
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

export default SearchBookingReferenceWithEmail;
