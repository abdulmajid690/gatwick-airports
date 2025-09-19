import React, { useState, useEffect } from "react";
import {
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { PaymentRequest } from "@stripe/stripe-js";
import domainUrl from "../../../common/config/domainUrl";
import setStoryStep from "../../../common/libs/setStoryStep";
import { ColorRing } from "react-loader-spinner";
import { useRouter } from "next/router";
import retreiveIntent from "../../../common/libs/retreiveIntent";
import apiKey from "../../../common/config/apiKey";

interface StripeFormProps {
  reference_no: string[];
  multiModeReference: string;
  handleSyncBooking: () => any;
  opitech: string | null;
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
  clientSecret: string;
  stripePaymentIntent: string;
}

function StripeForm({
  handleSyncBooking,
  reference_no,
  multiModeReference,
  total,
  firstName,
  lastName,
  email,
  mobile,
  airport,
  discountCode,
  handleValidate,
  opitech,
  responseError,
  supplierCost,
  service,
  clientSecret,
  stripePaymentIntent,
}: StripeFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  let router = useRouter();
  const [state, setState] = useState("initial");
  const [status, setStatus] = useState("");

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

      if (!stripe || !elements) {
        return;
      }
      let response = await handleSyncBooking();
      // CHECK IF USER ALREADY HAS MADE THE PAYMENT THEN REDIRECT
      let validateIntent = await retreiveIntent({
        key: apiKey,
        payment_intent_id: stripePaymentIntent,
        opitech_payment: opitech,
      });

      if (validateIntent?.status === "succeeded") {
        router.push(
          `/success?bookingReference=${
            response?.multi_mode_reference_no
          }&reference_no=${
            response?.reference_no
          }&transactionID=${stripePaymentIntent}&suppliercost=${supplierCost.toFixed(
            2
          )}&name=${firstName}${lastName}&email=${email}&mobile=${mobile}&totalamount=${total.toFixed(
            2
          )}&airport=${airport}&service=${service}&discountCode=${discountCode}&opitech=${opitech}`
        );
      }

      // END CHECKING STRIPE

      if (response?.reference_no?.length) {
        const uid = ""; ///sessionStorage.getItem('uid')?.replaceAll('"', '');
        const { error } = await stripe.confirmPayment({
          elements,
          confirmParams: {
            return_url: `${domainUrl}/success?bookingReference=${
              response?.multi_mode_reference_no
            }&reference_no=${
              response?.reference_no
            }&transactionID=${stripePaymentIntent}&suppliercost=${supplierCost.toFixed(
              2
            )}&name=${firstName}${lastName}&email=${email}&mobile=${mobile}&totalamount=${total.toFixed(
              2
            )}&airport=${airport}&service=${service}&discountCode=${discountCode}&opitech=${opitech}`,
          },
        });

        if (error.type === "card_error" || error.type === "validation_error") {
          setStatus(error?.message || "Something went wrong");
          setState("initial");
          setStoryStep(
            uid || "",
            "/booking",
            `&payment-error=${error?.message || "something went wrong"}`
          );
        } else {
          setStatus("An unexpected error occurred.");
          setState("initial");
          setStoryStep(
            uid || "",
            "/booking",
            `&payment-error=${
              error?.message || "An unexpected error occurred."
            }`
          );
        }
        setState("initial");
        setState("error");
      }
    }
  };

  return (
    <div id="payment-form">
      {responseError?.length ? (
        <div className="response-error">
          <p>{responseError}</p>
        </div>
      ) : null}
      <div className="header-title flex items-center justify-center py-10">
        <h2 className="text-3xl text-primary font-semibold capitalize">
          Payment details
        </h2>
      </div>
      <PaymentElement
        id="payment-element"
        options={{
          defaultValues: {
            billingDetails: {
              address: {
                country: "gb",
              },
            },
          },
        }}
      />

      <div className="btn-container flex items-center justify-center py-10">
        <button
          className="payment-btn text-base w-full py-3 px-5 bg-secondary  text-white font-medium rounded flex items-center justify-center"
          disabled={state === "loading" || !stripe || !elements}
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
            <span>Confirm Payment</span>
          )}
        </button>
      </div>
      {status ? (
        <div
          style={{
            background: "#f6f6f6",
            padding: "20px",
            textAlign: "center",
            borderRadius: "5px",
            color: "red",
            border: "1px solid red",
            marginBottom: "30px",
          }}
        >
          <strong>{status?.toUpperCase()}</strong>
        </div>
      ) : null}
    </div>
  );
}

export default StripeForm;
