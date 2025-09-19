import React, { useContext } from "react";
// import { SupportFormContainer } from "../CustomerDashboard.style";
import InputField from "../../../common/Components/InputField/InputField";
import SelectField from "../../../common/Components/SelectField/SelectField";
import { LoginContext } from "../../../context/loginContext";

const SupportForm = () => {
  const {
    departments,
    errors,
    ticketForm,
    setTicketForm,
    handleTicketChange,
    submitTicket,
  } = useContext(LoginContext);

  return (
    <div className="form ">
      <form action="" onSubmit={submitTicket}>
        <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
          <InputField
            label="Booking Reference: *"
            type="text"
            name="bookingReference"
            state={ticketForm.bookingReference}
            setState={handleTicketChange}
            error={errors.bookingReferenceError}
          />
          <InputField
            label="Full Name: *"
            type="text"
            name="full_name"
            state={ticketForm.full_name}
            setState={handleTicketChange}
            error={errors.fullNameError}
          />
        </div>
        <div className="grid md:grid-cols-2 grid-cols-1 gap-4 mt-4">
          <InputField
            label="Mobile Number: *"
            type="number"
            name="mobile_number"
            state={ticketForm.mobile_number}
            setState={handleTicketChange}
            error={errors.mobileNumberError}
          />
          <InputField
            label="Email Address: *"
            type="email"
            name="email"
            state={ticketForm.email}
            setState={handleTicketChange}
            error={errors.supportEmailError}
          />
        </div>
        <SelectField
          label="Select Department: *"
          placeholder=""
          name="department"
          options={departments}
          state={ticketForm.department}
          setState={handleTicketChange}
          error={errors.departmentError}
        />
        <InputField
          label="Subject: *"
          type="text"
          name="subject"
          state={ticketForm.subject}
          setState={handleTicketChange}
          error={errors.subjectError}
        />
        <div className="text-area-field">
          <label className="text-primary text-sm">Support Message: *</label>
          <textarea
            name="message"
            className={`${
              errors.messageError?.length
                ? ticketForm.message.length
                  ? "border border-slate-300"
                  : "border border-red-500"
                : "border border-slate-300"
            } w-full rounded-md p-2 text-sm`}
            cols={25}
            rows={7}
            value={ticketForm.message}
            onChange={(e) => handleTicketChange(e)}
          />

          <p
            className={`${
              errors.messageError?.length
                ? ticketForm.message.length
                  ? "hidden"
                  : "error-label"
                : ""
            } text-red-500 text-xs`}
          >
            {errors.messageError}
          </p>
        </div>
        <div className="accept-checkbox-field mt-4">
          <label htmlFor="agree" className="flex items-center">
            <input
              type="checkbox"
              id="agree"
              name="agree"
              value={ticketForm.agree}
              onChange={() =>
                setTicketForm({
                  ...ticketForm,
                  agree: !ticketForm.agree,
                })
              }
            />
            <span className="text-primary text-sm ml-2">
              I agree to Compare Your Parking Support Policy
            </span>
          </label>
          <p
            className={`${
              errors.agreeError?.length
                ? ticketForm.agree
                  ? "hidden"
                  : "error-label"
                : ""
            } text-red-500 text-xs`}
          >
            {errors.agreeError}
          </p>
        </div>
        <div className="btn-container mt-4">
          <button className="text-white bg-primary rounded-md py-2 px-6 text-sm">
            submit ticket
          </button>
        </div>
      </form>
    </div>
  );
};

export default SupportForm;
