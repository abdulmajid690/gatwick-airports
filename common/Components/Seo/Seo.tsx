import React from "react";
import Head from "next/head";
import GoogleAnalytics from "../Google/GoogleAnalytics";
import GoogleNoScript from "../Google/GoogleNoScript";

interface SeoProps {
  title?: string;
  keywords?: string;
  description?: string;
}

const Seo = ({ title, keywords, description }: SeoProps) => {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="keywords" content={keywords} />
        <meta name="description" content={description} />
        <GoogleAnalytics />
      </Head>
      <GoogleNoScript />
    </>
  );
};

export default Seo;
