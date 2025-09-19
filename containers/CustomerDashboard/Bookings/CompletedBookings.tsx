import React, { useContext, useEffect, useState } from "react";
import { LoginContext } from "../../../context/loginContext";
import moment from "moment";
import ShowBookingDetails from "./ShowBookingDetails";
import AmendModal from "./AmendModal";
import ExtendModal from "./ExtendModal";

const CompletedBookings = () => {
  const {
    storageData,
    handleAddReview,
    openBookingDetailsModal,
    setOpenBookingDetailsModal,
    amendBookingModal,
    extendBookingModal,
    setAmendBookingModal,
    setExtendBookingModal,
    extendBookingDetails
  } = useContext(LoginContext);

  let completedBookings = [];
  if (storageData) {
    let completeBookingFilter = storageData.booking?.filter(
      (booking: any) => booking.booking_details?.status === "completed"
    );
    completedBookings = completeBookingFilter;
  }
  // @ts-ignore
  const sortedBookings = completedBookings?.sort((a: any, b: any) => {
    const aDate = moment(a.booking_details.arrival_date);
    const bDate = moment(b.booking_details.arrival_date);

    if (aDate.isSameOrBefore(moment(), "day")) {
      return 1;
    } else if (bDate.isSameOrBefore(moment(), "day")) {
      return -1;
    }
    return aDate.diff(bDate);
  });
  const [openDetailsModalIndex, setOpenDetailsModalIndex] = useState(-1);
  // Extend array sort 
  const [openExtendModals, setOpenExtendModals] = useState(
    new Array(sortedBookings.length).fill(false)
  );

  return (
    <div className="  md:p-5 p-2 space-y-4">
      {sortedBookings?.map((singleBook: any, index: number) => {
        const { booking_details } = singleBook;
        let getDate = moment(booking_details.arrival_date).format("DD");
        // @ts-ignore
        let getMonth: string =moment(booking_details.arrival_date).format("MM") - 1;
        let getYear = moment(booking_details.arrival_date).format("yyyy");
        let getTime = parseFloat(booking_details.arrival_time);
        // @ts-ignore
        let futureDate = new Date(getYear, getMonth, getDate, getTime) / 1000;
        // @ts-ignore
        let todayDate = new Date() / 1000;
        let remainingDays = Math.round(futureDate - todayDate);
        let status = remainingDays <= 0 ? "expired" : "active";

        let departure = `${moment(booking_details.departure_date).format(
          "DD-MM-yyyy"
        )} ${booking_details.departure_time}`;
        let arrival = `${moment(booking_details.arrival_date).format(
          "DD-MM-yyyy"
        )} ${booking_details.arrival_time}`;

        return (
          <div
            key={index}
            className="flex small:flex-row flex-col small:items-center p-4 bg-white rounded-lg shadow-md"
          >
            <div className="flex-2">
              <div className="image"></div>
              <div className="details">
                <div className="xxs:flex items-center mb-2">
                  <h4 className="mr-2 text-primary font-semibold small:text-base xxs:text-[14px]">
                    Booking Ref:
                  </h4>
                  <h3 className="xxs:text-[14px] small:text-base">
                    {singleBook.reference_no}
                  </h3>
                  <div className="detail-btn bg-primary xxs:ml-2 text-white rounded px-3 hover:bg-secondary w-fit">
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
                  <h4 className="mr-2 text-primary font-semibold small:text-base xxs:text-[14px]">
                    Dep Date, Time:
                  </h4>
                  <h3 className="xxs:text-[14px] small:text-base">
                    {moment(singleBook.booking_details?.departure_date).format(
                      "ddd, DD MMM yyyy, hh:mm"
                    )}
                  </h3>
                </div>
                <div className="xxs:flex items-center mb-2">
                  <h4 className="mr-2 text-primary font-semibold small:text-base xxs:text-[14px]">
                    Return Date, Time:
                  </h4>
                  <h3 className="xxs:text-[14px] small:text-base">
                    {moment(singleBook.booking_details?.arrival_date).format(
                      "ddd, DD MMM yyyy, hh:mm"
                    )}
                  </h3>
                </div>
                <div className="xxs:flex items-center">
                  <h4 className="mr-2 text-primary font-semibold small:text-base xxs:text-[14px]">
                    Vehicle:
                  </h4>
                  <h3 className="xxs:text-[14px] small:text-base">
                    {`${singleBook.booking_details?.vehicle.make}, ${singleBook.booking_details?.vehicle.model}, ${singleBook.booking_details?.vehicle.color}, ${singleBook.booking_details?.vehicle.reg_no}`}
                  </h3>
                </div>
              </div>
            </div>
            <div className="flex-1 flex flex-col small:items-end mt-4 md:mt-0">
              <div className="flex flex-col item-center justify-center">
                <div className="flex items-center mb-2  small:justify-center">
                  <h4 className="mr-2 text-primary font-semibold small:text-base xxs:text-[14px]">
                    Status:
                  </h4>
                  <h3
                    className={
                      status === "active"
                        ? "text-secondary font-semibold capitalize "
                        : "text-red-500 font-semibold capitalize "
                    }
                  >
                    {status}
                  </h3>
                </div>
                <div className="flex flex-col space-y-2">
                  <div className="flex">
                    {status === "active" && (
                      <button
                        className="btn rounded-md mr-2 text-white p-2 text-sm bg-secondary"
                        onClick={() => setAmendBookingModal(true)}
                      >
                        Amend
                      </button>
                    )}
                    {status === "active" && (
                      <button
                        className="btn rounded-md mr-2 text-white p-2 text-sm bg-primary"
                        onClick={() => {
                          const updatedOpenExtendModals = [...openExtendModals];
                          updatedOpenExtendModals[index] =
                            !updatedOpenExtendModals[index];
                          setOpenExtendModals(updatedOpenExtendModals);
                        }}
                      >
                        Extend
                      </button>
                    )}
                    {status === "active" && (
                      <button className="btn rounded-md mr-2 text-white p-2 text-sm bg-red-500">
                        Cancel
                      </button>
                    )}
                  </div>
                  <div className="btn w-full flex small:justify-center">
                    {status === "active" && (
                      <button className="btn rounded-md mr-2 text-white p-2 text-sm bg-primary">
                        View Procedure
                      </button>
                    )}
                  </div>
                  {status === "expired" && (
                    <button
                      className="btn bg-secondary p-2 text-sm text-white rounded-md "
                      onClick={() =>
                        handleAddReview("/review", singleBook.reference_no)
                      }
                    >
                      Add Service Review
                    </button>
                  )}
                </div>
              </div>
            </div>
            <AmendModal
              open={amendBookingModal}
              setOpen={setAmendBookingModal}
              details={singleBook}
            />
            <ExtendModal
              open={openExtendModals[index]}
              setOpen={(value) => {
                const updatedOpenExtendModals = [...openExtendModals];
                updatedOpenExtendModals[index] = value;
                setOpenExtendModals(updatedOpenExtendModals);
              }}
              details={singleBook}
              departureDate={booking_details.departure_date}
              departureTime={booking_details.departure_time.slice(0, -3)}
              arrivalDate={booking_details.arrival_date}
              arrivalTime={booking_details.arrival_time.slice(0, -3)}
            />
          </div>
        );
      })}
    </div>
  );
};

export default CompletedBookings;
