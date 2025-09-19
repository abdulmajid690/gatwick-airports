import React from "react";
import Modal from "react-responsive-modal";
import "react-responsive-modal/styles.css";

interface ShowBookingDetailsProps {
  open: boolean;
  setOpen: (value: boolean) => void;
  details: any;
}

const ShowBookingDetails = ({
  open,
  setOpen,
  details,
}: ShowBookingDetailsProps) => {
  // console.log("Booking Details:", details);
  const { booking_details } = details;
  const totalAmount =
    parseFloat(booking_details.payment.admin_charges) +
    parseFloat(booking_details.payment.sms_charges) +
    parseFloat(booking_details.payment.cancellation_charges) +
    parseFloat(booking_details.payment.amount) -
    parseFloat(booking_details.payment.discount);
    const departureDate = new Date(booking_details.departure_date);
const options = { year: 'numeric' ,day: 'numeric' , month: 'short', };
//@ts-ignore
const formattedDate = departureDate.toLocaleDateString('en-US', options);

const ArrivalDate = new Date(booking_details.arrival_date);
const option = { year: 'numeric' ,day: 'numeric' , month: 'short', };
//@ts-ignore
const formattedDat = ArrivalDate.toLocaleDateString('en-US', option);
  return (
    <Modal
      open={open}
      onClose={() => setOpen(false)}
      center
      classNames={{
        modal: "path-customer-padding",
      }}
    >
      <div className="bg-primary flex justify-between text-white py-4  ">
        <h2 className="px-2">Booking Detail</h2>
        <h2 className="flex pr-16">
          Status :
          <p className="capitalize text-secondary font-semibold px-2">
            {booking_details.status}
          </p>
        </h2>
      </div>
      <div className="heading  px-2">
        <div className="ref flex  small:flex-row flex-col px-2 justify-between small:items-center border-b-2 border-double	 border-slate-300 ">
          <h2 className="flex  py-3 items-center ">
            Booking reference_no:
            <p className="px-2 font-medium text-primary text-[14px] ">
              {details.reference_no}
            </p>
          </h2>
          <h2 className="flex py-2 items-center">Book Date Time:</h2>
        </div>

        <div className="wrapper grid small:grid-cols-2 grid-cols-1 gap-7 p-4   border-b-2 border-double	 border-slate-300  ">
          <div className="First_side">
            <div className="date flex items-center justify-between ">
              <h2 className="py-2 text-sm">Departure Date Time: </h2>
              <span className="flex font-medium text-primary">
                <p className="px-2 ">{formattedDate}</p>
                {booking_details.departure_time}
              </span>
            </div>
            <div className="dep flex  items-center justify-between ">
              <h2 className="py-2 text-sm">Departure_Flight_no:</h2>
              <p className="px-2 font-medium text-primary text-[14px] ">
                {booking_details.departure_flight_no}
              </p>
            </div>
            <div className="dep flex  items-center justify-between ">
              <h2 className="py-2 text-sm">Departure_Terminal:</h2>
              <p className="px-2 font-medium text-primary text-[14px] ">
                {booking_details.departure_terminal}
              </p>
            </div>
            <div className="date flex items-center justify-between">
              <h2 className="py-2 text-sm">Arrival Date Time: </h2>
              <span className="flex font-medium text-primary">
                <p className="px-2 ">{formattedDat}</p>
                {booking_details.arrival_time}
              </span>
            </div>

            <div className="dep flex  items-center justify-between ">
              <h2 className="py-2 text-sm">Arrival_Flight_no:</h2>
              <p className="px-2 font-medium text-primary text-[14px] ">
                {booking_details.arrival_flight_no}
              </p>
            </div>
            <div className="dep flex  items-center justify-between ">
              <h2 className="py-2 text-sm">Arrival_Terminal:</h2>
              <p className="px-2 font-medium text-primary text-[14px] ">
                {booking_details.arrival_terminal}
              </p>
            </div>
          </div>

          <div className="second_side small:border-none border-t-2  border-slate-300  ">
            <h2 className="flex py-2 justify-between text-sm ">
              Color:
              <p className="px-2 font-medium text-primary text-[14px] ">
                {booking_details.vehicle.color}
              </p>
            </h2>
            <h2 className="flex py-2 justify-between text-sm">
              Make:
              <p className="px-2 font-medium text-primary text-[14px] ">
                {booking_details.vehicle.make}
              </p>
            </h2>
            <h2 className="flex py-2 justify-between text-sm">
              Model:
              <p className="px-2 font-medium text-primary text-[14px] ">
                {booking_details.vehicle.model}
              </p>
            </h2>
            <h2 className="flex py-2 justify-between text-sm">
              Reg_No:
              <p className="px-2 font-medium text-primary text-[14px] ">
                {booking_details.vehicle.reg_no}
              </p>
            </h2>
            <h2 className="flex py-2 justify-between text-sm">
              Days:
              <p className="px-2 font-medium text-primary text-[14px] ">
                {booking_details.no_of_days}
              </p>
            </h2>
            <h2 className="flex py-2 justify-between text-sm">
              People:
              <p className="px-2 font-medium text-primary text-[14px] ">
                {booking_details.no_of_peoples}
              </p>
            </h2>
          </div>
        </div>
        <div className="wrapper grid small:grid-cols-2 grid-cols-1 p-4 gap-7 ">
          <div className="side">
            <h2 className="flex py-2 items-center text-sm justify-between">
              Airport:
              <p className="px-2 font-medium text-primary text-[14px] ">
                {booking_details.company.airport.name}
              </p>
            </h2>
            <h2 className="flex py-2 items-center text-sm justify-between">
              CompanyName:
              <p className="px-2 font-medium text-primary text-[12px] text-right">
                {booking_details.company.name}
              </p>
            </h2>
            <h2 className="flex py-2 items-center text-sm justify-between">
              Type:
              <p className="px-2 font-medium text-primary text-[14px] ">
                {booking_details.company.type}
              </p>
            </h2>
          </div>
          <div className="side_2 small:border-none border-t-2 border-slate-300 ">
            <h2 className="flex py-2 items-center justify-between text-sm">
              Name:
              <span className="flex">
                <p className="pl-2 px-1 font-medium text-primary text-[14px] ">
                  {booking_details.customer.title}
                </p>
                <p className="pr-1 font-medium text-primary text-[14px] ">
                  {booking_details.customer.first_name}
                </p>
                <p className=" font-medium text-primary text-[14px] ">
                  {booking_details.customer.last_name}
                </p>
              </span>
            </h2>

            <h2 className="flex py-2 justify-between items-center text-sm">
              Contact:
              <p className="px-2 font-medium text-primary text-[14px] ">
                {booking_details.customer.contact_no}
              </p>
            </h2>
            <h2 className="flex xxs:flex-row flex-col py-2 justify-between xxs:items-center">
              BookingEmail:
              <p className="px-2 font-medium text-primary text-[12px] ">
                {booking_details.customer.email}
              </p>
            </h2>
          </div>
        </div>
        <div className="flex small:flex-row flex-col">
        <div className="w-full grid grid-cols-4  border-2 border-r-0 border-slate-300 my-2 ">
          <div className="p-2  text-[12px] md:text-sm font-semibold border-r-2  border-b-2  border-slate-300 text-center ">
            Admin
          </div>
          <div className="p-2 text-[12px] md:text-sm  font-semibold  border-r-2  border-b-2  border-slate-300 text-center ">
            Discount
          </div>
          <div className="p-2 text-[12px] md:text-sm  font-semibold  border-r-2  border-b-2  border-slate-300 text-center ">
            Sms
          </div>
          <div className="py-2 xs:text-[12px] text-[10px] md:text-sm  font-semibold  small:border-r-0 border-r-2  border-b-2  border-slate-300 text-center ">
            Cancellation
          </div>

          <div className="p-2 font-sm border-r-2  border-b-2  border-slate-300 text-center">
            {booking_details.payment.admin_charges}
          </div>
          <div className="p-2 font-sm border-r-2  border-b-2 border-slate-300 text-center">
            {booking_details.payment.discount}
          </div>
          <div className="p-2 font-sm border-r-2  border-b-2 border-slate-300 text-center">
            {booking_details.payment.sms_charges}
          </div>
          <div className="p-2 font-sm  border-b-2 small:border-r-0 border-r-2  border-slate-300 text-center">
            {booking_details.payment.cancellation_charges}
          </div>

          <div className="p-2 font-sm border-r-2   border-slate-300 text-center bg-primary text-white">
            {booking_details.payment.admin_charges}
          </div>
          <div className="p-2 font-sm border-r-2   border-slate-300 text-center bg-primary text-white">
            {booking_details.payment.discount}
          </div>
          <div className="p-2 font-sm border-r-2   border-slate-300 text-center bg-primary text-white">
            {booking_details.payment.sms_charges}
          </div>
          <div className="p-2 font-sm  small:border-r-0 border-r-2  border-slate-300 text-center bg-primary text-white">
            {booking_details.payment.cancellation_charges}
          </div>
        
      </div>
      <div className="w-full grid grid-cols-3  border-2  border-slate-300 my-2 ">
        <div className="p-2 text-[12px] md:text-sm font-semibold border-r-2  border-b-2  border-slate-300 text-center">
          Payment
        </div>
        <div className="p-2 text-[12px] md:text-sm font-semibold border-r-2  border-b-2  border-slate-300 text-center">
          Book Fee
        </div>
        <div className="p-2 text-[12px] md:text-sm font-semibold border-b-2  border-slate-300  text-center">
          Total Paid
        </div>
        <div className="p-2 font-sm border-r-2  border-b-2 border-slate-300 text-center">
        {booking_details.payment.type || "NAN"}
        </div>
        <div className="p-2 font-sm border-r-2  border-b-2 border-slate-300 text-center">
          {booking_details.payment.amount}
        </div>
        <div className="p-2 font-sm text-center border-b-2  border-slate-300 ">
          {totalAmount}
        </div>
        <div className="p-2 font-sm border-r-2   border-slate-300 text-center bg-primary text-white">
        {booking_details.payment.type || "NAN"}
        </div>
        <div className="p-2 font-sm border-r-2   border-slate-300 text-center bg-primary text-white">
          {booking_details.payment.amount}
        </div>
        <div className="p-2 font-sm text-center bg-primary text-white">
          {totalAmount}
        </div>
        
        
      </div>
      </div>
      </div>
    </Modal>
    
  );
};

export default ShowBookingDetails;
