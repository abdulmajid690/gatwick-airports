import React from "react";
import FooterNavlink from "./FooterNavlink";
import Image from "next/image";
import Link from "next/link";
import {
  FaMapMarkerAlt,
  FaTwitter,
  FaFacebookF,
  FaGoogle,
} from "react-icons/fa";
import { BsSunFill } from "react-icons/bs";

import phone from "../../images/white-phone.png";

export default function Sitemap() {
  return (
    <div className="sitemap-container flex-[2.5_1_0%] flex md:flex-row flex-col items-start justify-between lg:mt-0 mt-5 lg:pl-[70px] pl-0">
      <div className="footer-nav-links flex-1">
        <h3 className="text-[18px] text-white font-bold mb-7">Usefull links</h3>
        <ul>
          <FooterNavlink title="Home" url="/" />
          <FooterNavlink title="About us" url="/about-us" />
          <FooterNavlink
            title="Terms and conditions"
            url="/terms-and-conditions"
          />
          <FooterNavlink title="Privacy Policy" url="/privacy-policy" />
          <FooterNavlink title="Faqs" url="/faqs" />
          <FooterNavlink title="Contact-us" url="/contact-us" />
        </ul>
      </div>
      <div className="address flex-1 md:mt-0 mt-5 mr-[50px]">
        <h3 className="text-[18px] text-white font-bold mb-7">Address</h3>
        <div className="address-wrapper flex">
          <FaMapMarkerAlt className="text-[20px] text-white mt-[5px] mr-2 flex-[0.1_1_0%]" />
          <p className="text-[14px] text-white flex-1">
            Airport Comparison Agent Ltd Stanley House Kelvin Way, Crawley, RH10
            9SE
          </p>
        </div>
      </div>
      <div className="social-links-container flex-1 md:mt-0 mt-5">
        <h3 className="text-[18px] text-white font-bold mb-7">Connect us</h3>
        <div className="social-links">
          {/* <div className="social-icons flex items-center">
            <FaTwitter className="text-white text-[20px] mr-3" />
            <FaFacebookF className="text-white text-[20px] mr-3" />
            <FaGoogle className="text-white text-[20px]" />
          </div> */}
          <div className="contact-number mt-4">
            <Link
              className="text-white text-[14px] flex items-center"
              href="tel:01293 384080"
            >
              <Image
                className="mr-2"
                src={phone}
                alt="phone image"
                width={18}
              />
              01293 384080
            </Link>
          </div>
          <div className="time flex items-center mt-4">
            <BsSunFill className="text-[25px] text-white mr-2" />
            <p className="text-[14px] text-white">MON - FRI 09:00 To 17:00</p>
          </div>
        </div>
      </div>
    </div>
  );
}
