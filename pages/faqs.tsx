import React from "react";
import Accordions from "@/containers/FAQs/Accordians";
import Seo from "@/common/Components/Seo/Seo";

interface FaqsProps {
  seo: Record<string, string>;
}

export default function Faqs({ seo }: FaqsProps) {
  return (
    <>
      <Seo title={seo.title} />
      <Accordions />
    </>
  );
}

export async function getStaticProps() {
  return {
    props: {
      seo: {
        title: "Faqs Page | meet and greet Gatwick airport parking",
      },
    },
  };
}
