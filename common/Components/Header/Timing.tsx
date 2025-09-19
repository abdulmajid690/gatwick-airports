import React, { useContext,useEffect } from "react";
import Link from "next/link";
import { BsSunFill } from "react-icons/bs";
import { IoIosMail } from "react-icons/io";
import { LoginContext } from "../../../context/loginContext"; 
import { useRouter } from "next/router";
export default function Timing() {
  const { pathname } = useRouter();
  const { isLogin, handleOpenLoginForm, LogoutToDashboard } =
    useContext(LoginContext);

    useEffect(() => {
      if (isLogin) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = 'auto';
      }
    }, [isLogin]);

  return (
    <div className="timing-container bg-secondary  shadow-[0_3px_6px_#00000029]">
      <div className="wrapper max-w-[1280px] mx-auto flex  items-center justify-around py-2">
        <div className="time flex items-center justify-center xs:mr-10 mr-0 xs:mb-0 mb-2">
          <BsSunFill className="small:text-[25px] text-[20px] text-white mr-2" />
          <p className="small:text-[15px] text-[14px] text-white">
            MON - FRI 09:00 To 17:00
          </p>
        </div>
        {/* <div className="manage-booking md:block hidden">
        
              {pathname === '/customer' ? (
                <div className="content" onClick={LogoutToDashboard}>
                  <button className="text-white bg-primary rounded-lg px-5 py-1 border-none ">Logout</button>
                </div>
              ) : (
                <div className="content " onClick={handleOpenLoginForm}>
                  <button className="text-white bg-primary rounded-lg px-5 py-1 border-none  ">Login</button>
                  
                </div>
              )}
        </div>
         */}
      </div>
    </div>
  );
}
