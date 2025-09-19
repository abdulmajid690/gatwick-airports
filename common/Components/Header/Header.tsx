import React, { useState } from "react";
import Navlink from "../Navlink/Navlink";
import Image from "next/image";
import Link from "next/link";

//import image
import phone from "../../images/white-phone.png";
import logo from "../../images/logo.png";
import Timing from "./Timing";
import ToggleNavLinks from "./ToggleNavLinks";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoClose } from "react-icons/io5";

const Header = () => {
  const [isToggle, setIsToggle] = useState(false);
  const [isHover, setIsHover] = useState(false);

  return (
    <>
      <Timing />
      <header
        className={`header-container bg-white w-full ${
          isToggle ? "md:h-[80px] h-full" : "h-[80px]"
        } shadow-[0_3px_6px_#00000029] small:overflow-visible overflow-hidden`}
      >
        <div className="header-wrapper max-w-[1280px] mx-auto md:pl-10 pl-5 small:py-0 py-[7px] flex item-center justify-between">
          <div className="logo flex-1 flex items-center">
            <Link href="/" className="flex items-center">
              <Image
                src={logo}
                alt="logo"
                width={150}
                height={50}
                className="sm:w-[150px] w-[120px]"
              />
            </Link>
          </div>
          <nav className="navbar xl:flex-[1.5_1_0%] lg:flex-[2_1_0%] flex-[4_1_0%] small:flex hidden justify-end">
            <ul className="nav-links flex items-center justify-end">
              <Navlink title="home" url="/" />
              <Navlink
                title="airport parking"
                url="#"
                type="dropdown"
                isHover={isHover}
                setIsHover={setIsHover}
              />
              <Navlink title="about us" url="/about-us" />
              <Navlink title="contact us" url="/contact-us" />
              <div className="contact-number pl-5 pr-[40px] py-[26px] bg-primary flex items-center justify-between rounded-l-[20px]  shadow-[0_3px_6px_#00000029]">
                <Image
                  className="mr-4"
                  src={phone}
                  alt="phone image"
                  width={25}
                />
                <Link
                  className="xl:text-[18px] text-[14px] font-bold text-white"
                  href="tel:01293 384080"
                >
                  01293 384080
                </Link>
              </div>
            </ul>
          </nav>
          <div className="btn-container small:hidden flex items-center small:pr-10 pr-5 pl-5 py-5">
            <button
              className="toggle-btn"
              onClick={() => setIsToggle(!isToggle)}
            >
              {isToggle ? (
                <IoClose className="text-[30px] text-primary" />
              ) : (
                <RxHamburgerMenu className="text-[30px] text-primary" />
              )}
            </button>
          </div>
        </div>
        <ToggleNavLinks
          isToggle={isToggle}
          setIsToggle={setIsToggle}
          isHover={isHover}
          setIsHover={setIsHover}
          type="dropdown"
        />
      </header>
    </>
  );
};

export default Header;
