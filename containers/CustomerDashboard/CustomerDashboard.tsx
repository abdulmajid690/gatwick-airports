import React, { useContext ,useEffect} from 'react';
import Profile from './Profile';
import Features from './features';
import DashboardNavLinks from './DashboardNavLinks';
import NewSearchForm from './NewSearchForm';
import Bookings from './Bookings/Bookings';
import EditProfile from './EditProfile';
import Password from './Password';
import SupportTickets from './SupportTicket/SupportTickets';
import Reviews from './Reviews';
import CreditVouchers from './CreditVouchers';
import Logout from './Logout';
import { LoginContext } from '../../context/loginContext';

import { AirportObject } from '../../common/Components/SelectAirport/airports';
import Loader from "@/common/Components/Loader/Loader";

interface DashboardProps {
  airports: AirportObject[];
  props?: any;
}

const CustomerDashboard = ({ airports, props }: DashboardProps) => {
  const tabs: Record<string, (props: any) => JSX.Element> = {
    booking: (props: any) => <Bookings />,
    editProfile: (props: any) => <EditProfile />,
    password: (props: any) => <Password />,
    support: (props: any) => <SupportTickets />,
    review: (props: any) => <Reviews />,
    vouchers: (props: any) => <CreditVouchers />,
    logout: (props: any) => <Logout />,
  };

  const { links, setIsLoading ,isLoading} = useContext(LoginContext);
  
  // useEffect(() => {
  //   // @ts-ignore
  //   setIsLoading(true); 
  //   setTimeout(() => {
  //     setIsLoading(false); 
  //   }, 2000); 
  // }, [links, setIsLoading]);
  return (
    <>
   
    <div className=" mx-auto sm:px-8 px-2 max-w-[1280px] mt-8">
      <div className="bg-slate-200 rounded-lg xxs:p-4 p-2 space-y-4 ">
        <div className="md:flex justify-between items-center ">
          <Profile />
          <Features />
        </div>
        <div className="bg-gray-100 rounded-lg sm:p-6 p-2 bg-white border-l-4 border-secondary">
          <p className="text-sm text-gray-700">
            From your account dashboard, you can easily add, check, view, and manage your bookings, account details, service reviews, and support tickets.
          </p>
        </div>
        <DashboardNavLinks />
      </div>
      <div className="mt-5 1200:flex space-x-4">
        <div className="flex-1">{tabs[links](props)}</div>
        <div className="flex-2">
          <NewSearchForm airports={airports} />
        </div>
      </div>
    </div>
     </>
  );
};

export default CustomerDashboard;
