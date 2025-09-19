import Seo from "@/common/Components/Seo/Seo";
import AboutUs from "@/containers/AboutUs/AboutUs";
import React from "react";

interface AboutProps {
  seo: Record<string, string>;
}

export default function About({ seo }: AboutProps) {
  return (
    <>
      <Seo title={seo.title} />
      <AboutUs />
    </>
  );
}

export async function getStaticProps() {
  return {
    props: {
      seo: {
        title: "About Us Page | meet and greet Gatwick airport parking",
      },
    },
  };
}
