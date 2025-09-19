import React, { useContext } from 'react';
import SearchBookingReferenceWithEmail from './SearchBookingReferenceWithEmail';
import SearchEmailWithMobileAndReg_no from './SearchEmailWithMobileAndReg_no';
import { IoClose } from 'react-icons/io5';
import { FaTimes } from 'react-icons/fa';
import { LoginContext } from '../../../context/loginContext';

const Login = () => {
  const { isLogin, show, setShow, handleCloseLoginForm ,isLoggingIn } = useContext(LoginContext);

  return (
    <div className={`fixed top-0  bg-black bg-opacity-70 left-0 w-full h-full z-20 overflow-y-auto ${isLogin ? 'block' : 'hidden'}`}>
      <div className="absolute  w-full h-full top-0 left-0 z-10 " onClick={handleCloseLoginForm}></div>
      {show.isShow ? (
        <div className={`alert-container ${show.alert === 'danger' ? 'bg-red-500' : 'bg-green-500'} rounded-md p-2 md:w-1/5 w-3/5 absolute z-30 top-2 right-2 transition-opacity ${show.isShow ? 'opacity-100' : 'opacity-0'}`}>
          <div className={`p-2 ${show.alert}`}>
            <div className="flex justify-end">
              <button onClick={() => setShow({ isShow: false })}>
                <FaTimes className={`text-2xl ${show.alert === 'danger' ? 'text-white' : 'text-white'}`} />
              </button>
            </div>
            <h3 className={`text-${show.alert === 'danger' ? 'white' : 'white'} capitalize  text-[16px] `}>{show.message}</h3>
          </div>
        </div>
      ) : null}
      <div className="w-[90%] small:w-[80%] md:w-[60%] mx-auto h-fit relative z-30  top-[100px]  ">
        <div className="form-wrapper z-7 bg-white rounded-t-lg ">
          <div className="flex justify-between items-center bg-primary py-3 px-4 border-t border-l  border-primary rounded-t-lg">
            <h3 className="text-white text-xl">Manage My Booking(s)</h3>
            <button className="close-icon-btn" onClick={handleCloseLoginForm}>
              <IoClose className="text-2xl text-white" />
            </button>
          </div>
          <div className="flex flex-col md:flex-row small:p-6 p-4">
            <SearchBookingReferenceWithEmail />
            <SearchEmailWithMobileAndReg_no />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
