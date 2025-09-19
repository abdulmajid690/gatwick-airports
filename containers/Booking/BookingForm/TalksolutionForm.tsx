import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/router";
import { SiteObject } from "../../../common/@types/site";
import { ColorRing } from "react-loader-spinner";

interface TalksolutionFormProps {
  reference_no: string[];
  multiModeReference: string;
  handleSyncBooking: () => any;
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
  successUrl: string;
  failureUrl: string;
}

// eslint-disable-next-line react/display-name
const TalsolutionForm = ({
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
  successUrl,
  failureUrl,
}: TalksolutionFormProps) => {
  const { talksolution } = site;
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

    if (validationStatus ) {
      setState("loading");
      setStatus("");
      let response = await handleSyncBooking();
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
      action={talksolution.url}
      method="post"
    >
      <input type="hidden" name="ekashu_seller_id" value={talksolution.tId} />
      <input type="hidden" name="ekashu_seller_key" value={talksolution.key} />
      <input type="hidden" name="ekashu_reference" value={multiModeReference} />
      <input type="hidden" name="ekashu_card_name_required" value="true" />
      <input type="hidden" name="ekashu_card_first_name" value={firstName} />
      <input type="hidden" name="ekashu_card_last_name" value={lastName} />
      <input type="hidden" name="ekashu_amount" value={total.toFixed(2)} />
      <input type="hidden" name="ekashu_currency" value="GBP" />
      <input type="hidden" name="ekashu_description" value={email} />
      <input type="hidden" name="ekashu_invoice_email_address" value={email} />
      <input type="hidden" name="ekashu_auto_confirm" value="true" />
      <input type="hidden" name="ekashu_duplicate_check" value="error" />
      <input type="hidden" name="ekashu_card_address_required" value="false" />
      <input type="hidden" name="ekashu_card_address_verify" value="false" />
      <input type="hidden" name="ekashu_card_zip_code_verify" value="false" />
      <input type="hidden" name="ekashu_card_title_mandatory" value="false" />
      <input
        type="hidden"
        name="ekashu_card_email_address_mandatory"
        value="false"
      />
      <input
        type="hidden"
        name="ekashu_hash_code"
        id="ekashu_hash_code"
        value={code}
      />
      <input
        type="hidden"
        name="ekashu_hash_code_type"
        id="ekashu_hash_code_type"
        value="SHA256HMAC"
      />
      <input
        type="hidden"
        name="ekashu_hash_code_version"
        id="ekashu_hash_code_version"
        value="2.0.0"
      />
      <input
        type="hidden"
        name="ekashu_style_sheet"
        value="https://cloudfront.posinabox.eu/creditcall_gateway_branding_ecommerce/css/style_test.css"
      />
      <input type="hidden" name="ekashu_success_url" value={successUrl} />
      <input type="hidden" name="ekashu_failure_url" value={failureUrl} />

      <input
        type="hidden"
        name="ekashu_viewport"
        value="device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
      />

      <div className="btn-container flex items-center justify-center py-10">
        <button
          className="payment-btn text-base w-[95%] py-3 px-5 bg-secondary text-white font-medium rounded flex items-center justify-center"
          type="button"
          onClick={handleSubmit}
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

export default TalsolutionForm;
