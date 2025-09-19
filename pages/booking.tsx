import React, { useState, useEffect, useRef } from "react";
import apiKey from "../common/config/apiKey";
import apiUrl from "../common/config/apiUrl";
import fetchProduct from "../common/libs/fetchProduct";
import fetchAirport from "../common/libs/fetchAirports";
import fetchSite from "../common/libs/fetchSite";
import moment from "moment";
import { NextPageContext } from "next";
import { ProductObject } from "../common/@types/product";
import { AirportsObject } from "../common/@types/airport";
import { SiteObject } from "../common/@types/site";
import BookingForm from "../containers/Booking/BookingForm/BookingForm";
import BookingSummary from "../containers/Booking/BookingSummary/BookingSummary";
import { useRouter } from "next/router";
import calculateTotalPrice from "../common/libs/caclulateTotalPrice";
import Change from "../common/Components/Change/Change";
import Seo from "@/common/Components/Seo/Seo";

interface BookingProps {
  product: ProductObject;
  airports: AirportsObject[];
  site: SiteObject;
  seo: Record<string, string>;
}

export default function Booking({
  product,
  airports,
  site,
  seo,
}: BookingProps) {
  const { query } = useRouter();
  const [cancellation, setCancellation] = useState(false);
  const [sms, setSms] = useState(false);
  const [open, setOpen] = useState(false);
  const scrollToRef = useRef(null);
  const [vehicles, setVehicles] = useState([
    {
      make: "",
      model: "",
      color: "",
      reg_no: "",
    },
  ]);
  useEffect(() => {
    if (product?.quote && product?.token) {
      setVehicles([
        {
          model: "",
          color: "",
          make: "",
          reg_no: "",
        },
      ]);
    } else {
      setVehicles([
        {
          model: "TBC",
          color: "TBC",
          make: "TBC",
          reg_no: "TBC",
        },
      ]);
    }
  }, [product]);
  const price = parseFloat(product.price) * vehicles.length;
  const total = calculateTotalPrice(product, price, cancellation, sms);
  let airportsUpdate: AirportsObject[] = [];

  if (airports) {
    airports?.map((a: any) => {
      airportsUpdate.push({
        label: a.name,
        value: a.code,
        terminal: a.terminal,
      });
    });
  }

  const findIndex = airportsUpdate.findIndex(
    (a) => a.value === query?.airport?.toString()
  );
  return (
    <>
      <Seo title={seo.title} />
      <div
        className={`max-w-[1280px] mx-auto md:px-10 px-5 ${
          open ? "pt-10" : "pt-0"
        } ${open ? "overflow-visible" : "overflow-hidden"}`}
      >
        <div
          className={`edit-height ${
            open ? "1200:h-[172px] xs:h-[462px] h-[407px]" : "h-0"
          }`}
          ref={scrollToRef}
        >
          <Change
            refer="/booking"
            airports={airports}
            open={open}
            setOpen={setOpen}
          />
        </div>
      </div>
      <div
        className={`booking-details max-w-[1280px] mx-auto flex lg:flex-row flex-col justify-between md:px-10 px-5 md:py-10 py-5 `}
      >
        <BookingForm
          product={product}
          site={site}
          cancellation={cancellation}
          setCancellation={setCancellation}
          sms={sms}
          setSms={setSms}
          total={total}
          vehicles={vehicles}
          setVehicles={setVehicles}
          airport={airportsUpdate[findIndex]}
        />
        <BookingSummary
          product={product}
          airport={airportsUpdate[findIndex]}
          total={total}
          setOpen={setOpen}
          open={open}
          sms={sms}
          cancellation={cancellation}
          scrollTopRef={scrollToRef}
        />
      </div>
    </>
  );
}

export async function getServerSideProps({ query }: NextPageContext) {
  const product = await fetchProduct({
    key: apiKey,
    airport: query.airport?.toString() || "",
    departure: moment(query.departure).format("DD-MM-yyyy HH:mm"),
    arrival: moment(query.arrival).format("DD-MM-yyyy HH:mm"),
    sku: query.product?.toString() || "",
    discount_code: query.promocode?.toString() || "",
    return_response: "full",
  });

  const airports = await fetchAirport(apiUrl);

  const site = await fetchSite({
    key: apiKey,
    opitech_payment: product?.opitech_payment,
  });

  return {
    props: {
      seo: {
        title: "Booking Page | Meet and Greet Gatwick",
      },
      product,
      airports,
      site,
    },
  };
}
