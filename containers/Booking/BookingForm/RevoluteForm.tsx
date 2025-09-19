import React, { useEffect, useRef, useState } from "react";
import RevolutCheckout from "@revolut/checkout";
import { useRouter } from "next/router";
import { SiteObject } from "../../../common/@types/site";
import { ColorRing } from "react-loader-spinner";

interface RevoluteFormProps {
  reference_no: string[];
  multiModeReference: string;
  handleSyncBooking: (paymentType: string) => any;
  total: number;
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  airport: string;
  discountCode: string | string[] | undefined;
  handleValidate: () => any;
  responseError: string;
  supplierCost: number;
  service: string;
  site: SiteObject;
  orderObj: any;
}

// eslint-disable-next-line react/display-name
const RevoluteForm = ({
  handleSyncBooking,
  total,
  discountCode,
  reference_no,
  multiModeReference,
  firstName,
  lastName,
  email,
  mobile,
  handleValidate,
  responseError,
  site,
  orderObj,
  supplierCost,
  airport,
  service,
}: RevoluteFormProps) => {
  const { revolut } = site;

  // console.log(revolut, "revolute");

  let router = useRouter();
  const [state, setState] = useState("initial");
  const [, setStatus] = useState("");
  const formRef = useRef(null);

  async function handleFormSubmit(event: any) {
    event.preventDefault();

    let validationStatus = handleValidate();

    if (responseError.length > 0) {
      setState("error");
      setStatus("error");
      return;
    }
    const RC = await RevolutCheckout(orderObj?.token, revolut?.mode as any);

    if (validationStatus) {
      setState("loading");
      setStatus("");
      let response = await handleSyncBooking("revolute");
      if (response?.reference_no?.length) {
        RC.payWithPopup({
          name: firstName + " " + lastName,
          email: email,
          phone: mobile,
          onSuccess() {
            setState("initial");
            setStatus("");

            router
              .replace(
                `/success?bookingReference=${multiModeReference}&reference_no=${response?.reference_no.join(',')}&transactionID=${
                  orderObj?.id
                }&suppliercost=${supplierCost.toFixed(
                  2
                )}&name=${firstName}${lastName}&email=${email}&mobile=${mobile}&totalamount=${total.toFixed(
                  2
                )}&airport=${airport}&service=${service}&discountCode=${discountCode}&paymentMethod=Revolut`
              )
              .then(() => router.reload());
          },
          onError() {
            setState("error");
            setStatus("error");
          },
          onCancel() {
            setState("initial");
            setStatus("");
          },
        });
      } else {
        setState("error");
        setStatus("error");
        return;
      }
    }
  }

  return (
    <form
      ref={formRef}
      className="form-horizontal"
      role="form"
      onSubmit={handleFormSubmit}
      method="post"
    >
      <div className="btn-container flex items-center justify-center py-10">
        <button
          className="credit-card-btn payment-btn w-[95%] text-base  py-3 px-5 bg-secondary text-[#fff] font-medium rounded flex items-center justify-center"
          type="submit"
          // onClick={handleSubmit}
          disabled={!reference_no?.length}
        >
          {state === "loading" ? (
            <ColorRing
              visible={true}
              height="40"
              width="40"
              ariaLabel="vortex-loading"
              wrapperStyle={{}}
              wrapperClass="vortex-wrapper"
              colors={["#fff", "#fff", "#fff", "#fff", "#fff"]}
            />
          ) : (
            <span>Pay By Card</span>
          )}
        </button>
      </div>
    </form>
  );
};

export default RevoluteForm;
