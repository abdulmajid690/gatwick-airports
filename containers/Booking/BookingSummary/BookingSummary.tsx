import React, { MutableRefObject } from "react";
import Image from "next/image";
import { ProductObject } from "../../../common/@types/product";
import { useRouter } from "next/router";
import moment from "moment";
import { AirportsObject } from "../../../common/@types/airport";
import BookingFeature from "./BookingFeature";
interface BookingSummaryProps {
  product: ProductObject;
  airport: AirportsObject;
  total: number;
  open: boolean;
  setOpen: (value: boolean) => void;
  sms: boolean;
  cancellation: boolean;
  scrollTopRef: MutableRefObject<null>;
}

const BookingSummary = ({
  product,
  airport,
  total,
  setOpen,
  open,
  sms,
  cancellation,
  scrollTopRef,
}: BookingSummaryProps) => {
  const { query } = useRouter();

  const handleOpen = () => {
    setOpen(!open);
    executeScroll();
  };
  const executeScroll = () => {
    if (scrollTopRef !== null) {
      //@ts-ignore
      scrollTopRef.current.scrollIntoView();
    }
  };

  return (
    <div className="booking-summary-container flex-1">
      <div className="product-summary bg-white shadow-[0_3px_13px_#00000029] p-5">
        <div className="title">
          <h3 className="text-[18px] text-secondary font-semibold">
            {product.name}
          </h3>
          <h4 className="text-[14px] text-primary font-semibold italic">
            {product.type}
          </h4>
        </div>
        <div className="product-img py-3">
          <Image
            src={product.image}
            alt={product.name}
            width={100}
            height={100}
            className="w-full h-[130px]"
          />
        </div>
        <div className="select-details">
          <div className="row flex items-center justify-between mb-2">
            <p className="text-[14px] text-darkGray capitalize">
              traveling from:
            </p>
            <p className="text-[14px] capitalize">{airport.label} airport</p>
          </div>
          <div className="row flex items-center justify-between mb-2">
            <p className="text-[14px] text-darkGray capitalize">
              departure date:
            </p>
            <p className="text-[14px] capitalize">
              {moment(query.departure).format("ddd, DD MMM YYYY")}
            </p>
          </div>
          <div className="row flex items-center justify-between mb-2">
            <p className="text-[14px] text-darkGray capitalize">
              departure time:
            </p>
            <p className="text-[14px] capitalize">
              {moment(query.departure).format("HH:mm")}
            </p>
          </div>
          <div className="row flex items-center justify-between mb-2">
            <p className="text-[14px] text-darkGray capitalize">
              arrival date:
            </p>
            <p className="text-[14px] capitalize">
              {moment(query.arrival).format("ddd, DD MMM YYYY")}
            </p>
          </div>
          <div className="row flex items-center justify-between mb-2">
            <p className="text-[14px] text-darkGray capitalize">
              arrival time:
            </p>
            <p className="text-[14px] capitalize">
              {moment(query.arrival).format("HH:mm")}
            </p>
          </div>
        </div>
        <div className="btn-container flex justify-end">
          <button
            className="change-date text-[12px] text-white font-semibold py-1 px-2 bg-secondary rounded-3xl capitalize"
            onClick={handleOpen}
          >
            change
          </button>
        </div>
        <div className="product-details mt-2">
          <div className="row flex items-center justify-between mb-2">
            <p className="text-[14px] text-darkGray capitalize">price:</p>
            <p className="text-[14px] capitalize">
              £ {product.price_before_discount}
            </p>
          </div>
          <div className="row flex items-center justify-between mb-2">
            <p className="text-[14px] text-darkGray capitalize">discount:</p>
            <p className="text-[14px] capitalize">
              - £ {product.discount ? product.discount : "0.00"}
            </p>
          </div>
          {product.sms_charges ? (
            <div className="row flex items-center justify-between mb-2">
              <p className="text-[14px] text-darkGray capitalize">
                sms charges:
              </p>
              <p className="text-[14px] capitalize">
                £ {sms ? product.sms_charges : "0.00"}
              </p>
            </div>
          ) : null}
          {product.cancellation_charges ? (
            <div className="row flex items-center justify-between mb-2">
              <p className="text-[14px] text-darkGray capitalize">
                cancellation charges:
              </p>
              <p className="text-[14px] capitalize">
                £ {cancellation ? product.cancellation_charges : "0.00"}
              </p>
            </div>
          ) : null}
          <div className="row flex items-center justify-between mb-2">
            <p className="text-[14px] text-darkGray capitalize">booking fee:</p>
            <p className="text-[14px] capitalize">£ {product.admin_charges}</p>
          </div>
        </div>
        <div className="total-amount flex items-center justify-between mt-5">
          <h3 className="text-[20px] text-primary font-bold capitalize">
            total price.
          </h3>
          <h2 className="text-3xl text-[#3D3D3D] font-bold">
            £ {total.toFixed(2)}
          </h2>
        </div>
      </div>
      <BookingFeature />
    </div>
  );
};

export default BookingSummary;
