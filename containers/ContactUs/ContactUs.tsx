import React from "react";
import Link from "next/link";

// import react icons
import { IoIosMail } from "react-icons/io";
import { FaPhoneAlt } from "react-icons/fa";

const ContactUs = () => {
  return (
    <div className="max-w-[1280px] mx-auto lg:px-10 px-5 py-10">
      <div className="wrapper">
        <div className="title">
          <h1 className="lg:text-6xl md:text-5xl sm:text-4xl text-3xl text-primary text-center font-semibold mb-20">
            Contact Us
          </h1>
        </div>
        <div className="contact-links">
          <Link
            className="flex items-center text-primary font-medium"
            href="mailto:support@wedealairportparking.co.uk"
          >
            <IoIosMail className="text-[25px] mr-2" />
            support@wedealairportparking.co.uk
          </Link>
          <Link
            className="flex items-center text-primary font-medium mt-4"
            href="tel:01293 384080"
          >
            <FaPhoneAlt className="text-[20px] mr-2" />
            01293 384080
          </Link>
        </div>
      </div>
      <div className="complaint-form mt-10">
        <iframe
          title="Feedback Form"
          className="freshwidget-embedded-form"
          id="freshwidget-embedded-form"
          src="https://justpark.freshdesk.com/widgets/feedback_widget/new?&widgetType=embedded"
          scrolling="no"
          height="800px"
          width="100%"
          frameBorder="0"
        ></iframe>
      </div>
    </div>
  );
};

export default ContactUs;
