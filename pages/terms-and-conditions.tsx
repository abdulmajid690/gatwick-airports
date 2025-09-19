import Seo from "@/common/Components/Seo/Seo";
import TermsAndConditions from "@/containers/TermsAndConditions/TermsAndConditions";
import React from "react";

interface TermsProps {
  seo: Record<string, string>;
}

export default function Terms({ seo }: TermsProps) {
  return (
    <>
      <Seo title={seo.title} />
      <TermsAndConditions />
    </>
  );
}

export async function getStaticProps() {
  return {
    props: {
      seo: {
        title:
          "Terms and Conditions Page | meet and greet Gatwick airport parking",
      },
    },
  };
}
