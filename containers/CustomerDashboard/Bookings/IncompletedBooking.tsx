import React, { useContext, useState } from 'react';
import { LoginContext } from '../../../context/loginContext';
import moment from 'moment';
import ShowBookingDetails from './ShowBookingDetails';

const IncompletedBooking = () => {
  const { storageData } = useContext(LoginContext);
  let incompletedBookings = [];

  if (storageData) {
    let incompletedBookingFilter = storageData.booking?.filter(
      (booking: any) => {
        return booking.booking_details?.status === 'incompleted';
      }
    );
    incompletedBookings = incompletedBookingFilter;
  }

  const sortedIncompletedBookings = incompletedBookings?.sort(
    (a: any, b: any) => {
      const aDepartureDate = moment(a.booking_details?.departure_date);
      const bDepartureDate = moment(b.booking_details?.departure_date);
      
      if (aDepartureDate.isSameOrBefore(moment(), 'day')) {
        return 1;
      } else if (bDepartureDate.isSameOrBefore(moment(), 'day')) {
        return -1;
      }
      return aDepartureDate.diff(bDepartureDate);
    }
  );

  const [openDetailsModalIndex, setOpenDetailsModalIndex] = useState(-1);

  return (
    <div className="space-y-4">
      {sortedIncompletedBookings?.map((singleBook: any, index: number) => {
        const departureDate = moment(
          singleBook.booking_details?.departure_date
        );
        const remainingDays = departureDate.diff(moment(), 'days');
        const status = remainingDays < 0 ? 'expired' : 'active';
        return (
          <div key={index} className="bg-white p-5 small:m-5 m-2 rounded-lg shadow-md space-y-2 md:flex justify-between">
            <div className="wrapper">
            <div className="xxs:flex items-center mb-2">
              <h4 className="mr-2 text-primary font-semibold">Booking Ref:</h4>
              <h3>{singleBook.reference_no}</h3>
              <div className="detail-btn bg-primary xxs:ml-2 text-white rounded px-3 hover:bg-secondary w-fit ">
                <button
                  onClick={() => setOpenDetailsModalIndex(index)}
                  className='text-sm'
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
              <h4 className="mr-2 text-primary font-semibold">Dep Date, Time:</h4>
              <h3>
                {moment(
                  singleBook.booking_details?.departure_date
                ).format('ddd, DD MMM yyyy, hh:mm')}
              </h3>
            </div>
            <div className="xxs:flex items-center  mb-2">
              <h4 className="mr-2 text-primary font-semibold">Return Date, Time:</h4>
              <h3>
                {moment(
                  singleBook.booking_details?.arrival_date
                ).format('ddd, DD MMM yyyy, hh:mm')}
              </h3>
            </div>
            <div className="xxs:flex items-center ">
              <h4 className="mr-2 text-primary font-semibold">Vehicle:</h4>
              <h3>{`${singleBook.booking_details?.vehicle.make}, ${singleBook.booking_details?.vehicle.model}, ${singleBook.booking_details?.vehicle.color}, ${singleBook.booking_details?.vehicle.reg_no}`}</h3>
            </div></div>
            <div className="flex mr-11 mt-2">
              <h4 className="mr-2 text-primary font-semibold">Status:</h4>
              <h3
                className={
                  status === 'active'
                    ? 'text-secondary font-semibold capitalize'
                    : 'text-red-500 font-semibold capitalize'
                }
              >
                {status}
              </h3>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default IncompletedBooking;
