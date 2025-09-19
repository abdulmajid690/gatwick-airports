import type { AppProps } from "next/app";
import Layout from "../common/Components/Layout/Layout";
import "../styles/globals.css";
import Head from "next/head";
import Script from "next/script";
import Login from '../common/Components/Login/Login';
import {useState} from 'react';
import {LoginProvider} from '../context/loginContext';

import ScrollToTop from "@/common/libs/ScrollToTop";
export default function App({ Component, pageProps }: AppProps) {
  const [isLogin, setIsLogin] = useState(false);
  return (
    <>
      <Head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0"
        />
      </Head>
      <LoginProvider>
        <Login />
      <Layout>
        <Component {...pageProps} />
      </Layout>
      <ScrollToTop/>
      </LoginProvider>
    </>
  );
}
