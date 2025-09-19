import Seo from "@/common/Components/Seo/Seo";
import PrivacyPolicy from "@/containers/PrivacyPolicy/PrivacyPolicy";
import React from "react";

interface PrivacyProps {
  seo: Record<string, string>;
}

export default function Privacy({ seo }: PrivacyProps) {
  return (
    <>
      <Seo title={seo.title} />
      <PrivacyPolicy />
    </>
  );
}

export async function getStaticProps() {
  return {
    props: {
      seo: {
        title: "Privacy Policy Page | meet and greet Gatwick airport parking",
      },
    },
  };
}
