import React, { useContext, useState } from "react";
import { LoginContext } from "../../../context/loginContext";
import moment from "moment";
import ShowBookingDetails from "./ShowBookingDetails";

const CancelledBookings = () => {
  const { storageData } = useContext(LoginContext);
  let cancelledBookings = [];

  if (storageData) {
    let cancelBookingFilter = storageData.booking?.filter((booking: any) => {
      return booking.booking_details?.status === "cancelled";
    });
    cancelledBookings = cancelBookingFilter;
  }

  const [openDetailsModalIndex, setOpenDetailsModalIndex] = useState(-1);

  return (
    <div className="space-y-4">
      {cancelledBookings?.map((singleBook: any, index: number) => {
        return (
          <div
            key={index}
            className="bg-white p-5 small:m-5 m-2 rounded-lg shadow-md space-y-2  md:flex justify-between"
          >
            <div className="wrapper ">
              <div className="xxs:flex items-center mb-2">
                <h4 className="mr-2 text-primary font-semibold">
                  Booking Ref:
                </h4>
                <h3>{singleBook.reference_no}</h3>
                <div className="detail-btn bg-primary xxs:ml-2 text-white rounded px-3 hover:bg-secondary w-fit ">
                  <button
                    onClick={() => setOpenDetailsModalIndex(index)}
                    className="text-sm"
                  >
                    Details
                  </button>
                  <ShowBookingDetails
                    open={openDetailsModalIndex === index}
                    setOpen={() => setOpenDetailsModalIndex(-1)}
                    details={singleBook}
                  />
                </div>
              </div>
              <div className="xxs:flex items-center mb-2">
                <h4 className="mr-2 text-primary font-semibold">
                  Dep Date, Time:
                </h4>
                <h3>
                  {moment(singleBook.booking_details?.departure_date).format(
                    "ddd, DD MMM yyyy, hh:mm"
                  )}
                </h3>
              </div>
              <div className="xxs:flex items-center mb-2">
                <h4 className="mr-2 text-primary font-semibold">
                  Return Date, Time:
                </h4>
                <h3>
                  {moment(singleBook.booking_details?.arrival_date).format(
                    "ddd, DD MMM yyyy, hh:mm"
                  )}
                </h3>
              </div>
              <div className="xxs:flex items-center">
                <h4 className="mr-2 text-primary font-semibold">Vehicle:</h4>
                <h3>{`${singleBook.booking_details?.vehicle.make}, ${singleBook.booking_details?.vehicle.model}, ${singleBook.booking_details?.vehicle.color}, ${singleBook.booking_details?.vehicle.reg_no}`}</h3>
              </div>
            </div>
            <div className="flex mr-11 mt-2">
              <h4 className="mr-2 text-primary font-semibold">Status:</h4>
              <h3 className="text-red-500 font-semibold capitalize">
                Cancelled
              </h3>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CancelledBookings;
