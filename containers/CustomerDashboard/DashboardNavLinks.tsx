import React, { useContext } from 'react';
import { LoginContext } from '../../context/loginContext';

const DashboardNavLinks = () => {
  const { links, setLinks, LogoutToDashboard } = useContext(LoginContext);

  return (
    <ul className="pt-2 grid grid-cols-3 md:grid-cols-5 lg:grid-cols-5 gap-4">
  <li
    className={`${
      links === 'booking' ? 'text-secondary border-primary' : 'text-primary border-secondary'
    } font-semibold 1200:text-[16px] md:text-[14px] text-[12px] cursor-pointer bg-white md:bg-transparent md:border-0 border-l-4  py-2 rounded-md   uppercase text-center`}
    onClick={() => setLinks('booking')}
  >
    bookings
  </li>
  <li
    className={`${
      links === 'editProfile' ? 'text-secondary border-primary' : 'text-primary border-secondary'
    } font-semibold 1200:text-[16px] md:text-[14px] text-[12px] cursor-pointer bg-white md:bg-transparent md:border-0 border-l-4  py-2 rounded-md   uppercase text-center`}
    onClick={() => setLinks('editProfile')}
  >
    profile
  </li>
  <li
    className={`${
      links === 'password' ? 'text-secondary border-primary' : 'text-primary border-secondary'
    } font-semibold 1200:text-[16px] md:text-[14px] text-[12px] cursor-pointer bg-white md:bg-transparent md:border-0 border-l-4  py-2 rounded-md   uppercase text-center`}
    onClick={() => setLinks('password')}
  >
    password
  </li>
  {/* <li
    className={`${
      links === 'support' ? 'text-secondary border-primary' : 'text-primary border-secondary'
    } font-semibold 1200:text-[16px] md:text-[14px] text-[12px] cursor-pointer bg-white md:bg-transparent md:border-0 border-l-4  py-2 rounded-md   uppercase text-center`}
    onClick={() => setLinks('support')}
  >
    support tickets
  </li> */}
  <li
    className={`${
      links === 'review' ? 'text-secondary border-primary' : 'text-primary border-secondary '
    } font-semibold 1200:text-[16px] md:text-[14px] text-[12px] cursor-pointer bg-white md:bg-transparent md:border-0 border-l-4  py-2 rounded-md   uppercase text-center flex items-center justify-center`}
    onClick={() => setLinks('review')}
  >
    reviews
  </li>
  {/* <li
    className={`${
      links === 'vouchers' ? 'text-secondary border-primary' : 'text-primary border-secondary'
    } font-semibold 1200:text-[16px] md:text-[14px] text-[12px] sm:whitespace-nowrap cursor-pointer bg-white md:bg-transparent md:border-0 border-l-4  py-2 rounded-md   uppercase text-center`}
    onClick={() => setLinks('vouchers')}
  >
    credit vouchers
  </li> */}
  <li
    className="text-primary border-secondary font-semibold 1200:text-[16px] md:text-[14px] text-[12px] cursor-pointer bg-white md:bg-transparent md:border-0 border-l-4  py-2 rounded-md   uppercase text-center"
    onClick={LogoutToDashboard}
  >
    logout
  </li>
</ul>

  );
};

export default DashboardNavLinks;
