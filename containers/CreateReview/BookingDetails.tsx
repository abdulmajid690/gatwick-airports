import React from "react";
import moment from "moment";

interface BookingDetailsProps {
  bookingDetail: any;
}

const BookingDetails = ({ bookingDetail }: BookingDetailsProps) => {
  return (
    <div className="booking-details-container mt-20 ">
      <div className="title mb-4">
        <h2 className="md:text-3xl text-2xl text-primary font-semibold">
          Your Booking Details
        </h2>
      </div>
      <div className="wrapper flex items-center p-5 shadow-[0_0_6px_#00000029] rounded-md max-md:flex-col  max-md:justify-between">
        <div className="booking-date flex items-center flex-1 mr-3  max-md:flex justify-between w-full">
          <div className="booking-date-title">
            <h3 className="text-base font-semibold text-primary">
              Booking Date
            </h3>
          </div>
          <div className="booking-date-time">
            <p className="text-base text-[#565656]">{`${moment(
              bookingDetail?.created_at
            ).format("DD-MMMM-yyyy")} ${moment(
              bookingDetail?.created_at
            ).format("HH:mm")}`}</p>
          </div>
        </div>
        <div className="departure flex items-center flex-1 mr-3 max-md:flex justify-between w-full">
          <div className="departure-title">
            <h3 className="text-base font-semibold text-primary">
              Departure Date
            </h3>
          </div>
          <div className="departure-date">
            <p className="text-base text-[#565656]">{`${moment(
              bookingDetail?.booking_details.departure_dateTime
            ).format("DD-MMMM-yyyy HH:mm")}`}</p>
          </div>
        </div>
        <div className="arrival flex items-center flex-1 max-md:flex justify-between w-full mr-3 ">
          <div className="arrival-title">
            <h3 className="text-base font-semibold text-primary">
              Arrival Date
            </h3>
          </div>
          <div className="arrival-date">
            <p className="text-base text-[#565656]">{`${moment(
              bookingDetail?.booking_details.arrival_dateTime
            ).format("DD-MMMM-yyyy HH:mm")}`}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingDetails;
