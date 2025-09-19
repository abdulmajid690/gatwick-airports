import React, { useState } from "react";
import { SiteObject } from "../../../common/@types/site";
import { ColorRing } from "react-loader-spinner";

interface WorldpayFormProps {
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
  worldpaySession: string;
  worldpayRedirectUrl: string;
  worldpayState: string;
  setWorldpayState: (value: string) => any;
}

// eslint-disable-next-line react/display-name
const WorldpayForm = ({
  reference_no,
  multiModeReference,
  handleSyncBooking,
  handleValidate,
  responseError,
  worldpayRedirectUrl,
  worldpayState,
}: WorldpayFormProps) => {
  const [state, setState] = useState("initial");
  const [, setStatus] = useState("");

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    let validationStatus = handleValidate();

    if (responseError.length > 0) {
      setState("error");
      setStatus("error");
      // return;
    }

    if (validationStatus) {
      setState("loading");
      setStatus("");

      let response = await handleSyncBooking("worldpay");
      if (response?.reference_no?.length && worldpayRedirectUrl) {
        setState("success");
      } else {
        setState("error");
        setStatus("error");
        return;
      }
    }
  };

  return (
    <>
      {responseError?.length ? (
        <div
          style={{
            marginTop: 20,
            textAlign: "center",
            fontSize: "13px",
          }}
          className="alert alert-danger alert-dismissible fade show"
        >
          <strong>{responseError}</strong>
        </div>
      ) : null}
      <div className="flex items-center justify-center py-10 ">
        <button
          className={`payment-btn w-[95%] text-base  py-3 px-5 bg-secondary text-white font-medium rounded flex items-center justify-center`}
          title={`${
            !worldpayRedirectUrl
              ? "BUTTON IS DISABLED UNTILL BOOKING IS PROCESSED....."
              : ""
          }`}
          disabled={!reference_no?.length}
          type="button"
          onClick={handleSubmit}
        >
          {worldpayState === "loading" || state === "loading" ? (
            <ColorRing
              height="40"
              width="40"
              colors={["#fff", "#fff", "#fff", "#fff", "#fff"]}
              visible={true}
              ariaLabel="rings-loading"
            />
          ) : (
            <span>Pay By Card</span>
          )}
        </button>
      </div>
    </>
  );
};

export default WorldpayForm;
