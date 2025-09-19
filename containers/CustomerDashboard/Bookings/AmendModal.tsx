import React, { useContext } from "react";
import Modal from "react-responsive-modal";
import "react-responsive-modal/styles.css";
// import { AmendModalContainer } from './CustomerBookings.style';
import InputField from "../../../common/Components/InputField/InputField";
import DatePicker from "react-datepicker";
import { LoginContext } from "../../../context/loginContext";
import moment from "moment";
import times from "../../../common/Components/SearchForm/times";
import "react-datepicker/dist/react-datepicker.css";
import SelectField from "../../../common/Components/SelectField/SelectField";

interface AmendModalProps {
  open: boolean;
  setOpen: (value: boolean) => void;
  details: any;
}
const AmendModal = ({ open, setOpen, details }: AmendModalProps) => {
  const {
    amendForm,
    setAmendForm,
    terminals,
    titles,
    handleChangeAmendForm,
    setAmendBookingModal,
    setExtendBookingModal,
  } = useContext(LoginContext);

  const handleChangeStates = () => {
    setAmendBookingModal(false);
    setExtendBookingModal(true);
  };
  return (
    <Modal
      open={open}
      onClose={() => setOpen(false)}
      center
      classNames={{
        modal: "path-customer",
      }}
    >
      <div className="content grid gap-4 ">
        <form className="w-full ">
          <div className="title">
            <h3 className="text-primary text-xl">Amend Booking</h3>
            <div className="flex items-center my-4 rounded">
              <div className="w-1/5 h-[4px] bg-secondary rounded-lg"></div>
              <div className="w-full h-[2px] bg-slate-300"></div>
            </div>
          </div>
          <div className=" border-2 border-secondary border-dashed p-2 mb-2 rounded-md ">
            <div className="extend-label">
              <div className="exist-password-label bg-[#ffc10763] p-3 my-3 rounded-lg border-2 border-secondary">
                <label className="text-primary font-semibold flex text-[16px] justify-center">
                  To change Booking Dates, please use
                  <p
                    className="text-secondary px-1 font-semibold cursor-pointer "
                    onClick={handleChangeStates}
                  >
                    Extend Booking
                  </p>
                  option
                </label>
              </div>
            </div>
            <div className="input-group grid small:grid-cols-2 grid-cols-1 gap-4 mb-2">
              <div className="departure-date single-field flex flex-col leading-9">
                <label  className="text-primary">Drop-off Date</label>
                <DatePicker
                  dateFormat="EEE, dd-MMM-yyyy"
                  selected={moment(amendForm.departureDate).toDate()}
                  className="border border-[#bbb] rounded px-4 py-2 text-base !shadow-none"
                  onChange={(date) =>
                    date &&
                    setAmendForm({
                      ...amendForm,
                      departureDate: date,
                    })
                  }
                  minDate={moment().toDate()}
                  readOnly
                />
              </div>
              <div className="departure-time single-field flex flex-col leading-9">
                <label  className="text-primary"> Drop-off Time *</label>
                <select
                  value={amendForm.departureTime}
                  onChange={(e) =>
                    setAmendForm({
                      ...amendForm,
                      departureTime: e.target.value,
                    })
                  }
                  name="departureTime"
                  className="border border-[#bbb] rounded px-4 py-2 text-base"
                >
                  {times.map((o, index) => {
                    return <option key={index}>{o}</option>;
                  })}
                </select>
              </div>
            </div>
            <div className="input-group grid small:grid-cols-2 grid-cols-1 gap-4 mb-4">
              <div className="arrival-date single-field flex flex-col leading-9">
                <label  className="text-primary">Return Date</label>
                <DatePicker
                  dateFormat="EEE, dd-MMM-yyyy"
                  selected={moment(amendForm.arrivalDate).toDate()}
                  className="border border-[#bbb] rounded px-4 py-2 text-base !shadow-none"
                  onChange={(date) =>
                    date &&
                    setAmendForm({
                      ...amendForm,
                      arrivalDate: date,
                    })
                  }
                  minDate={moment().toDate()}
                  readOnly
                />
              </div>
              <div className="arrival-time single-field flex flex-col leading-9">
                <label className="text-primary">Return Time *</label>
                <select
                  value={amendForm.arrivalTime}
                  onChange={(e) =>
                    setAmendForm({
                      ...amendForm,
                      arrivalTime: e.target.value,
                    })
                  }
                  name="departureTime"
                  className="border border-[#bbb] rounded px-4 py-2 text-base"
                >
                  {times.map((o, index) => {
                    return <option key={index}>{o}</option>;
                  })}
                </select>
              </div>
            </div>
            <div className="input-group grid small:grid-cols-2 grid-cols-1 gap-4">
              <SelectField
                name="departureTerminal"
                label="Departure Terminal *"
                options={terminals}
                state={amendForm.departureFlight}
                setState={handleChangeAmendForm}
              />
              <InputField
                name="departureFlight"
                label="Departure Flight *"
                type="text"
                state={amendForm.departureFlight}
                setState={handleChangeAmendForm}
              />
            </div>
            <div className="input-group grid small:grid-cols-2 grid-cols-1 gap-4">
              <SelectField
                name="arrivalTerminal"
                label="Arrival Terminal *"
                options={terminals}
                state={amendForm.arrivalTerminal}
                setState={handleChangeAmendForm}
              />
              <InputField
                name="arrivalFlight"
                label="Arrival Flight *"
                type="text"
                state={amendForm.arrivalFlight}
                setState={handleChangeAmendForm}
              />
            </div>
          </div>
          <div className=" border-2 border-secondary border-dashed p-2 mb-2 rounded-md grid grid-cols-1 ">
            <div className="input-group grid small:grid-cols-7 grid-cols-1 gap-4 ">
              <SelectField
                name="title"
                label="Title *"
                options={titles}
                state={amendForm.title}
                setState={handleChangeAmendForm}
                className="md:col-span-1 col-span-3 "
              />
              <div className="col-span-3">
                <InputField
                  name="first_name"
                  label="First Name *"
                  type="text"
                  state={amendForm.first_name}
                  setState={handleChangeAmendForm}
                />
              </div>
              <div className="col-span-3">
                <InputField
                  name="sure_name"
                  label="Surname *"
                  type="text"
                  state={amendForm.sure_name}
                  setState={handleChangeAmendForm}
                />
              </div>
            </div>
            <div className="input-group grid small:grid-cols-6 grid-cols-1 gap-4 ">
              <div className="col-span-2">
                <InputField
                  name="contact_no"
                  label="Contact *"
                  type="text"
                  state={amendForm.contact_no}
                  setState={handleChangeAmendForm}
                />
              </div>
              <div className="col-span-2">
                <InputField
                  name="address"
                  label="Address *"
                  type="text"
                  state={amendForm.address}
                  setState={handleChangeAmendForm}
                />
              </div>
              <div className="col-span-2">
                <InputField
                  name="postCode"
                  label="PostCode *"
                  type="text"
                  state={amendForm.postCode}
                  setState={handleChangeAmendForm}
                />
              </div>
            </div>
          </div>
          <div className=" border-2 border-secondary border-dashed p-2 mb-2 rounded-md">
            <div className="input-group grid small:grid-cols-2 grid-cols-1 gap-4">
              <InputField
                name="make"
                label="Make *"
                type="text"
                state={amendForm.make}
                setState={handleChangeAmendForm}
              />
              <InputField
                name="modal"
                label="Modal *"
                type="text"
                state={amendForm.modal}
                setState={handleChangeAmendForm}
              />
            </div>
            <div className="input-group grid small:grid-cols-2 grid-cols-1 gap-4">
              <InputField
                name="color"
                label="Color *"
                type="text"
                state={amendForm.color}
                setState={handleChangeAmendForm}
              />
              <InputField
                name="reg_no"
                label="Registration *"
                type="text"
                state={amendForm.reg_no}
                setState={handleChangeAmendForm}
              />
            </div>
          </div>
          <div className="accept-checkbox-field">
            <label htmlFor="agree" className="flex items-center">
              <input
                type="checkbox"
                id="agree"
                name="agree"
                value={amendForm.agree}
                onChange={() =>
                  setAmendForm({
                    ...amendForm,
                    agree: !amendForm.agree,
                  })
                }
                className="w-4 h-4 mr-2 bg-secondary"
              />
              <span className="text-primary">
                I agree to Terms and Conditions
              </span>
            </label>
          </div>
          <div className="btn-container">
            <button
              type="submit"
              className="text-white bg-secondary my-4 py-2 px-6 rounded-md"
            >
              Amend Booking
            </button>
          </div>
        </form>
        <div className="amend-section-content w-full ">
          <h2 className="text-primary text-2xl mb-4">
            Booking Amendment (
            <span className="text-secondary">Section : 6</span>)
          </h2>
          <p className="text-slate-500 mb-4 ">
            A. <strong className="text-primary">Amendment Email</strong>
          </p>
          <ul className="pl-5 list-disc list-inside">
            <li className="text-slate-500 mb-4">
              <strong className="text-primary">6.A.1</strong> More than 48 hours
              amendment notice from the date of the departure - 5.00 GBP admin
              charges applies.
            </li>
            <li className="text-slate-500 mb-4">
              <strong className="text-primary">6.A.2</strong> Between 24 to 48
              hours amendment notice from the date of the departure - 10.00 GBP
              admin charges applies.
            </li>
            <li className="text-slate-500 mb-4">
              <strong className="text-primary">6.A.3</strong> Less than 24 hours
              amendment notice from the date of the departure - 15.00 GBP admin
              charges applies (not guaranteed).
            </li>
            <li className="text-slate-500 mb-4">
              <strong className="text-primary">6.A.4</strong> Please Note:
              6.A.1, 6.A.2, 6.A.3 amendment charges not applicable for date
              change.
            </li>
          </ul>
          <p className="text-slate-500 mb-4 ">
            B. <strong className="text-primary">Amendment - Website</strong>
          </p>
          <ul className="pl-5 list-disc list-inside">
            <li className="text-slate-500 mb-4">
              <strong className="text-primary">6.B.1</strong> Less than 24 hours
              from the date of the departure - you cannot amend the booking.
            </li>
          </ul>
          <p className="text-slate-500 mb-4 ">
            C.{" "}
            <strong className="text-primary">
              Amendment - Travel Date Change
            </strong>
          </p>
          <ul className="pl-5 list-disc list-inside">
            <li className="text-slate-500 mb-4">
              <strong className="text-primary">6.C.1</strong> More than 48 hours
              travel date change notice - 10.00 GBP admin charges plus extra
              day(s) charges.
            </li>
            <li className="text-slate-500 mb-4">
              <strong className="text-primary">6.C.2</strong> Between 24 to 48
              hours travel date change notice - 20.00 GBP admin charges plus
              extra day(s) charges.
            </li>
            <li className="text-slate-500 mb-4">
              <strong className="text-primary">6.C.3</strong> Less than 24 hours
              hours travel date change notice - please contact 0203 404 5567.
            </li>
            <li className="text-slate-500 mb-4">
              <strong className="text-primary">6.C.4</strong> Amendments of
              depart date to any new future depart date is not guaranteed,
              subject to availability.
            </li>
          </ul>
          <p className="text-slate-500 mb-4 ">
            D.{" "}
            <strong className="text-primary">
              Amendment - Non-Flexible Products
            </strong>
          </p>
          <ul className="pl-5 list-disc list-inside">
            <li className="text-slate-500 mb-4">
              <strong className="text-primary">6.D.1</strong> Non-Flexible rate
              bookings cannot be amended, cancelled or refunded.
            </li>
          </ul>
        </div>
      </div>
    </Modal>
  );
};

export default AmendModal;
