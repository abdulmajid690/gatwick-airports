import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/router";
import { SiteObject } from "../../../common/@types/site";
import { ColorRing } from "react-loader-spinner";

interface TrustPaymentFormProps {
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
  code: string;
  timestamp: string;
  successUrl: string;
  failureUrl: string;
}

// eslint-disable-next-line react/display-name
const TrustPaymentForm = ({
  handleSyncBooking,
  total,
  reference_no,
  multiModeReference,
  firstName,
  lastName,
  email,
  mobile,
  airport,
  discountCode,
  handleValidate,
  responseError,
  supplierCost,
  service,
  site,
  code,
  timestamp,
  successUrl,
  failureUrl,
}: TrustPaymentFormProps) => {
  const { trustpayment } = site;
  let router = useRouter();
  const [state, setState] = useState("initial");
  const [status, setStatus] = useState("");
  const [submit, setSubmit] = useState(false);
  const formRef = useRef(null);

  useEffect(() => {
    if (submit && state === "success") {
      //@ts-ignore
      formRef.current.submit();
    }
  }, [submit, state]);
  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    let validationStatus = handleValidate();

    if (responseError.length > 0) {
      setState("error");
      setStatus("error");
      return;
    }

    if (validationStatus) {
      setState("loading");
      setStatus("");
      let response = await handleSyncBooking("trustpayment");
      if (response?.reference_no?.length) {
        setSubmit(true);
        setState("success");
      } else {
        setState("error");
        setStatus("error");
        return;
      }
    }
  };

  return (
    <form
      ref={formRef}
      className="form-horizontal"
      role="form"
      action={trustpayment.url}
      method="post"
    >
      <input
        type="hidden"
        name="sitereference"
        value={trustpayment.site_reference}
      />
      <input type="hidden" name="stprofile" value="default" />
      <input type="hidden" name="settlestatus" value="0" />
      <input type="hidden" name="version" value={trustpayment.version} />
      <input type="hidden" name="orderreference" value={multiModeReference} />
      <input type="hidden" name="currencyiso3a" value="GBP" />
      <input type="hidden" name="mainamount" value={total.toFixed(2)} />
      <input type="hidden" name="billingemail" value={email} />
      <input type="hidden" name="billingfirstname" value={firstName} />
      <input type="hidden" name="billinglastname" value={lastName} />
      <input type="hidden" name="ruleidentifier" value="STR-6" />
      <input type="hidden" name="successfulurlredirect" value={successUrl} />
      <input type="hidden" name="ruleidentifier" value="STR-13" />
      <input type="hidden" name="errorurlredirect" value={failureUrl} />
      <input type="hidden" name="ruleidentifier" value="STR-7" />
      <input type="hidden" name="declinedurlredirect" value={failureUrl} />
      <input type="hidden" name="sitesecurity" value={code} />
      <input type="hidden" name="sitesecuritytimestamp" value={timestamp} />

      <div className="btn-container flex items-center justify-center py-10">
        <button
          className="credit-card-btn payment-btn w-[95%] text-base  py-3 px-5 bg-secondary text-[#fff] font-medium rounded flex items-center justify-center"
          type="button"
          onClick={handleSubmit}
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

export default TrustPaymentForm;
