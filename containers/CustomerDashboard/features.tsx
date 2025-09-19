import React, { useContext } from 'react';
import { LoginContext } from '../../context/loginContext';

const Features = () => {
  const { bookings, storageData } = useContext(LoginContext);

  return (
    <div className="flex-[2] flex items-center justify-around 1200:pl-9 sm:pl-4 pt-6 md:pt-0 ">
      <div className="booking-box bg-red-500 rounded-lg flex flex-col items-center mr-15 1200:p-12 md:p-6 sm:p-6 xxs:p-4 p-2 ">
        <h3 className="sm:text-4xl text-2xl font-semibold text-white">{bookings?.length > 9 ? bookings?.length : `0${bookings?.length}`}</h3>
        <p className="sm:text-lg text-sm text-white">Booking(S)</p>
      </div>
      <div className="ticket-box bg-green-500 rounded-lg flex flex-col items-center mr-15 1200:p-12 md:p-6 sm:p-6 xxs:p-4 p-2 ">
        <h3 className="sm:text-4xl text-2xl font-semibold text-white">
          {storageData.ticket?.length > 9
            ? storageData.ticket?.length
            : `0${storageData.ticket?.length}`}
        </h3>
        <p className="sm:text-lg text-sm text-white">Ticket(S)</p>
      </div>
      <div className="review-box bg-purple-500 rounded-lg flex flex-col items-center 1200:p-12 md:p-6 sm:p-6 xxs:p-4 p-2 ">
        <h3 className="sm:text-4xl text-2xl font-semibold text-white">
          {storageData.review?.length > 9
            ? storageData.review?.length
            : `0${storageData.review?.length}`}
        </h3>
        <p className="sm:text-lg text-sm text-white">Review(S)</p>
      </div>
    </div>
  );
};

export default Features;
