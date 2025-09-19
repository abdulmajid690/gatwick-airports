import React from "react";
import LogoWrapper from "./LogoWrapper";
import Sitemap from "./Sitemap";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="footer-container bg-primary">
      <div className="footer-wrapper max-w-[1280px] mx-auto flex lg:flex-row flex-col-reverse items-start justify-between md:px-10 px-5 md:py-20 py-5">
        <LogoWrapper />
        <Sitemap />
      </div>
      <div className="bottom-footer sm:text-center text-justify text-white pb-5 md:px-10 px-5 sm:text-base text-[14px] font-normal">
        Copyright 2022 - AIRPORT COMPARISON AGENT LTD, Developed by{" "}
        <Link
          className="text-secondary font-semibold"
          href="https://www.binaryops.co/"
          target="_blank"
        >
          Binary Ops Pvt Ltd.
        </Link>
      </div>
    </footer>
  );
};

export default Footer;
