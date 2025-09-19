import React, { useContext, useEffect, useRef, useState } from "react";
import Modal from "react-responsive-modal";
import "react-responsive-modal/styles.css";

import DatePicker from "react-datepicker";
import moment from "moment";
import "react-datepicker/dist/react-datepicker.css";
import { LoginContext } from "../../../context/loginContext";
import times from "../../../common/Components/SearchForm/times";
import initializeDepartureDate from "@/common/libs/initializeDepartureDate";
import initializeArrivalDate from "@/common/libs/initializeArrivalDate";

interface ExtendModalProps {
  open: boolean;
  setOpen: (value: boolean) => void;
  details: any;
  departureDate: string;
  departureTime: string;
  arrivalDate: string;
  arrivalTime: string;
}

const ExtendModal = ({ open, setOpen, details, departureDate, departureTime, arrivalDate, arrivalTime }: ExtendModalProps) => {
  const {
    extendForm,
    setExtendForm,
    handleSubmitExtendBooking,
    extendBookingDetails,
    setExtendBookingDetails,
    
  } = useContext(LoginContext);

  let departureDateTime = `${departureDate} ${departureTime}`;
  let arrivalDateTime = `${arrivalDate} ${arrivalTime}`

  const [departure, setDeparture] = useState(
    initializeDepartureDate(departureDateTime || "")
  );
  const [arrival, setArrival] = useState(
    initializeArrivalDate(arrivalDateTime || "")
  );
  
  const setDepartureDate = (date: Date) => {
    let depTime = moment(date).format("HH:mm");
    let arrivalTime = moment(arrival).format("HH:mm");

    let depDate = moment(date).format("yyyy-MM-DD");
    let arrivalDate = moment(date).add(7, "days").format("yyyy-MM-DD");

    setDeparture(moment(`${depDate} ${depTime}`).format("yyyy-MM-DD HH:mm"));
    setArrival(
      moment(`${arrivalDate} ${arrivalTime}`).format("yyyy-MM-DD HH:mm")
    );
  };

  const setArrivalDate = (date: Date) => {
    setArrival(moment(date).format("yyyy-MM-DD HH:mm"));
  };

  const setTime = (time: string, mode: string) => {
    const [h, m] = time.split(":").map((v) => parseInt(v, 10));

    if (mode === "arrival") {
      setArrival(
        moment(arrival)
          .set("hours", h)
          .set("minutes", m)
          .format("yyyy-MM-DD HH:mm")
      );
    } else {
      setDeparture(
        moment(departure)
          .set("hours", h)
          .set("minutes", m)
          .format("yyyy-MM-DD HH:mm")
      );
    }
  };

  const dropRef = useRef<HTMLInputElement>(null);
  const pickerRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (pickerRef.current !== null) {
      //@ts-ignore
      pickerRef.current.input.readOnly = true;
    }

    if (dropRef.current !== null) {
      //@ts-ignore
      dropRef.current.input.readOnly = true;
    }
    if (open && departure.length && arrival.length) {
      setExtendForm({
        ...extendForm,
        departureDateTime: departure,
        arrivalDateTime: arrival,
        airport:details.booking_details?.company.airport.code,
        sku: details.booking_details?.company.sku,
        discountCode: details.booking_details?.payment.discount_code,
        price: details.booking_details?.payment.amount,
      });
    }
  }, [pickerRef, dropRef, open, departure, arrival]);

  console.log("extendForm",extendForm)

  return (
    <Modal
      open={open}
      onClose={() => setOpen(false)}
      center
      classNames={{
        modal: "path-customer",
      }}
    >
      <div className="content grid gap-4">
        <form action="" className="w-full" onSubmit={handleSubmitExtendBooking}>
          <div className="title">
            <h3 className="text-primary text-xl">Extend Booking</h3>
            <div className="flex items-center my-4 rounded">
              <div className="w-1/5 h-[4px] bg-secondary rounded-lg"></div>
              <div className="w-full h-[2px] bg-slate-300"></div>
            </div>
          </div>
          <div className=" border-2 border-secondary border-dashed p-2 mb-2 rounded-md ">
            <div className="extend-label">
              <div className="exist-password-label bg-[#ffc10763] p-3 my-3 rounded-lg border-2 border-secondary ">
                <label className="text-primary font-semibold text-[12px] flex justify-center">
                  Change or Extend in parking days may subject to additional
                  charges by Car Park and admin fee. 
                </label>
              </div>
            </div>
            <div className="input-group grid grid-cols-2 gap-4 mb-2">
              <div className="departure-date single-field flex flex-col leading-9">
                <label className="text-primary">Drop-off Date</label>
                <DatePicker
                  dateFormat="EEE, dd-MMM-yyyy"
                  className="border border-[#bbb] rounded px-4 py-2 text-base !shadow-none"
                  selected={moment(departure).toDate()}
                  minDate={moment().toDate()}
                  onChange={setDepartureDate}
                />
              </div>
              <div className="departure-time single-field flex flex-col leading-9">
                <label className="text-primary">Drop-off Time</label>
                <select
                  value={moment(departure).format("HH:mm")}
                  onChange={(e) => setTime(e.target.value, "departure")}
                  name="departure"
                  className="border border-[#bbb] rounded px-4 py-2 text-base "
                >
                  {times.map((o, index) => {
                    return <option key={index}>{o}</option>;
                  })}
                </select>
              </div>
            </div>
            <div className="input-group grid grid-cols-2 gap-4 mb-2">
              <div className="arrival-date single-field flex flex-col leading-9">
                <label className="text-primary">Return Date</label>
                <DatePicker
                  dateFormat="EEE, dd-MMM-yyyy"
                  className="border border-[#bbb] rounded px-4 py-2 text-base !shadow-none"
                  selected={moment(arrival).toDate()}
                  minDate={moment(departure).toDate()}
                  onChange={setArrivalDate}
                />
              </div>
              <div className="arrival-time single-field flex flex-col leading-9">
                <label className="text-primary">Return Time</label>
                <select
                  value={moment(arrival).format("HH:mm")}
                  onChange={(e) => setTime(e.target.value, "arrival")}
                  name="arrival"
                  className="border border-[#bbb] rounded px-4 py-2 text-base "
                >
                  {times.map((o, index) => {
                    return <option key={index}>{o}</option>;
                  })}
                </select>
              </div>
            </div>
            <div className="btn-container ">
              <button
                type="submit"
                className="bg-primary text-white rounded px-4 py-2 my-2"
              >
                Extend Booking
              </button>
            </div>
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
              6.A.1, 6.A.2, 6.A.3 Amendment charges not applicable for date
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

export default ExtendModal;
