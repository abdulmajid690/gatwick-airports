import React, { useContext } from 'react';
import { LoginContext } from '../../../context/loginContext';
import CompletedBookings from './CompletedBookings';
import IncompletedBooking from './IncompletedBooking';
import CancelledBookings from './CancelledBookings';

interface BookingsProps {
  props?: any;
}

const Bookings = ({ props }: BookingsProps) => {
  const { bookingTabLinks, setBookingTabLinks } = useContext(LoginContext);
  const tabs: Record<string, (props: any) => JSX.Element> = {
    completed: (props: any) => <CompletedBookings />,
    incompleted: (props: any) => <IncompletedBooking />,
    cancelled: (props: any) => <CancelledBookings />,
  };
  return (
    <div className="bg-slate-200 rounded-md md:p-4 p-2 mb-9">
      <div className="title py-4">
        <div className="flex md:flex-row flex-col md:items-center justify-between">
          <h3 className="text-primary font-semibold text-xl md:mb-0 mb-2 ">Bookings List</h3>
          <div className="info-btns grid sm:grid-cols-3 xxs:grid-cols-2 grid-cols-1 gap-2  ">
            <button
              className={
                bookingTabLinks === 'completed'
                  ? 'single-tab-btn active bg-secondary md:p-3 p-2 rounded-md small:text-sm  text-[12px]  mr-2 text-white'
                  : 'single-tab-btn bg-primary md:p-3 p-2 rounded-md small:text-sm text-[12px]  mr-2 text-white'
              }
              onClick={() => setBookingTabLinks('completed')}
            >
              Complete bookings
            </button>
            <button
              className={
                bookingTabLinks === 'incompleted'
                  ? 'single-tab-btn active bg-secondary md:p-3 p-2 rounded-md small:text-sm text-[12px]  mr-2 text-white'
                  : 'single-tab-btn bg-primary md:p-3 p-2 rounded-md small:text-sm text-[12px]  mr-2 text-white'
              }
              onClick={() => setBookingTabLinks('incompleted')}
            >
              Incomplete bookings
            </button>
            <button
              className={
                bookingTabLinks === 'cancelled'
                  ? 'single-tab-btn active bg-secondary md:p-3 p-2 rounded-md small:text-sm text-[12px] mr-2   text-white'
                  : 'single-tab-btn bg-primary md:p-3 p-2 rounded-md small:text-sm text-[12px]  mr-2 text-white'
              }
              onClick={() => setBookingTabLinks('cancelled')}
            >
              Cancelled bookings
            </button>
          </div>
        </div>
        <div className="flex items-center mt-2">
          <div className="md:w-1/5 w-2/5 rounded-md h-[4px] bg-secondary"></div>
          <div className="w-full h-[2px] bg-slate-300"></div>
        </div>
      </div>
      <div className="tabs-container"style={{ maxHeight: "540px", overflowY: "auto" }}>{tabs[bookingTabLinks](props)}</div>
    </div>
  );
};

export default Bookings;
