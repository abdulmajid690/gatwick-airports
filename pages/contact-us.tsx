import Seo from "@/common/Components/Seo/Seo";
import ContactUs from "@/containers/ContactUs/ContactUs";
import React from "react";

interface ContactProps {
  seo: Record<string, string>;
}

export default function Contact({ seo }: ContactProps) {
  return (
    <>
      <Seo title={seo.title} />
      <ContactUs />
    </>
  );
}

export async function getStaticProps() {
  return {
    props: {
      seo: {
        title: "Contact Us Page | meet and greet Gatwick airport parking",
      },
    },
  };
}
