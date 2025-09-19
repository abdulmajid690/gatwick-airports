import React, { useEffect, useState ,useContext} from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { airportsPages } from "@/common/libs/airportsPages";
import { LoginContext } from "../../../context/loginContext"; 

interface setIsToggle {
  isToggle: boolean;
  type: string;
  setIsToggle: (value: boolean) => void;
  isHover: boolean;
  setIsHover: (value: boolean) => void;
}

export default function ToggleNavLinks({
  isToggle,
  setIsToggle,
  type,
  isHover,
  setIsHover,
}: setIsToggle) {
  // @ts-ignore
  const { pathname } = useRouter();

  const handleClose = () => {
    setIsToggle(false);
  };

  const handleOpenDropdown = () => {
    setIsHover(true);
  };

  const handleCloseDropdown = () => {
    setIsHover(false);
    setIsToggle(false);
  };

  //@ts-ignore
  const { isLogin, handleOpenLoginForm, LogoutToDashboard } =useContext(LoginContext);

    useEffect(() => {
      if (isLogin) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = 'auto';
      }
    }, [isLogin]);


  return (
    <div className="toggle-navlinks-container max-w-[1280px] mx-auto small:px-10 px-5 small:hidden">
      <ul className="navlinks">
        <li
          className={`p-3 capitalize font-medium border-t-[1px] border-primary`}
          onClick={handleClose}
        >
          <Link
            className={`text-[14px] ${
              pathname === "/" ? "text-secondary" : "text-primary"
            }`}
            href="/"
          >
            home
          </Link>
        </li>
        <li
          className={`p-3 capitalize font-medium border-t-[1px] border-primary`}
          onMouseEnter={handleOpenDropdown}
        >
          <h4 className="text-[14px] text-primary">airport parking</h4>
          {isHover && type === "dropdown" ? (
            <ul className="nav-links pt-2">
              {airportsPages?.map((p, index) => {
                return (
                  <li
                    key={index}
                    className="p-3 capitalize font-medium border-t-[1px] border-primary"
                    onClick={handleCloseDropdown}
                  >
                    <Link
                      href={p.url}
                      className="text-[14px] text-primary"
                      target="_blank"
                    >
                      {p.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : null}
        </li>
        <li
          className={`p-3 capitalize font-medium border-t-[1px] border-primary`}
          onClick={handleClose}
        >
          <Link
            className={`text-[14px] ${
              pathname === "/about-us" ? "text-secondary" : "text-primary"
            }`}
            href="/about-us"
          >
            about us
          </Link>
        </li>
        <li
          className={`p-3 capitalize font-medium border-t-[1px] border-primary`}
          onClick={handleClose}
        >
          <Link
            className={`text-[14px] ${
              pathname === "/contact-us" ? "text-secondary" : "text-primary"
            }`}
            href="/contact-us"
          >
            contact us
          </Link>
        </li>
        <li className="manage-booking py-2  border-t-[1px] ">
        
              {pathname === '/customer' ? (
                <div className="content" onClick={LogoutToDashboard}>
                  <button className="text-white bg-primary rounded-lg px-5 py-1 border-none ">Logout</button>
                </div>
              ) : (
                <div className="content " onClick={handleOpenLoginForm}>
                  <button className="text-white bg-primary rounded-lg px-5 py-1 border-none  ">Login</button>
                  
                </div>
              )}
        </li>
      </ul>
      
    </div>
  );
}
