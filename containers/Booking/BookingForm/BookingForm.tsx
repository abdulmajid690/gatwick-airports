import React, { useState, useEffect } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { ProductObject } from "../../../common/@types/product";
import { SiteObject } from "../../../common/@types/site";
import UserDetail from "./UserDetail";
import TravelDetail from "./TravelDetail";
import VehicleDetail from "./VehicleDetail";
import { VehicleObject } from "../../../common/@types/vehicle";
import { AirportsObject } from "../../../common/@types/airport";
import useBookingForm from "../../../hooks/useBookingForm";
import { useRouter } from "next/router";
import validateBookingForm from "../../../common/libs/validateBookingForm";
import createIntent from "../../../common/libs/createIntent";
import apiKey from "../../../common/config/apiKey";
import moment from "moment";
import domainUrl from "../../../common/config/domainUrl";
import updateBooking from "../../../common/libs/updateBooking";
import TakepaymentForm from "./TakepaymentForm";
import PaypalForm from "./PaypalForm";
import TalsolutionForm from "./TalksolutionForm";
import StripePay from "./StripePay";
import storeBooking from "../../../common/libs/storeBooking";
import WorldpayForm from "./WorldpayForm";
import getWorldpaySession from "../../../common/libs/getWorldpaySession";
import getTakepaymentSignature from "../../../common/libs/getTakepaymentSignature";
import updateIntent from "../../../common/libs/updateIntent";
import getEncryptedCode from "../../../common/libs/getEncryptedCode";
import getTrustPaymentEncryptedCode from "../../../common/libs/getTrustPaymentEncryptedCode";
import createRevoluteOrder from "../../../common/libs/createRevoluteOrder";
import updateRevoluteOrder from "../../../common/libs/updateRevoluteOrder";

// Validation Sweet alert toast
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import TrustPaymentForm from "./TrustPaymentForm";
import RevoluteForm from "./RevoluteForm";
// End Validation Sweet alert toast
interface bookingFormProps {
  product: ProductObject;
  site: SiteObject;
  sms: boolean;
  cancellation: boolean;
  setCancellation: (value: boolean) => void;
  setSms: (value: boolean) => void;
  total: number;
  vehicles: VehicleObject[];
  setVehicles: React.Dispatch<React.SetStateAction<VehicleObject[]>>;
  airport: AirportsObject;
}

const BookingForm = ({
  product,
  site,
  cancellation,
  sms,
  setCancellation,
  setSms,
  total,
  vehicles,
  setVehicles,
  airport,
}: bookingFormProps) => {
  const stripePromise = site?.stripe ? loadStripe(site?.stripe?.key) : null;
  const { query } = useRouter();
  const [, setState] = useState("initial");
  const [responseError, setResponseError] = useState("");
  const [syncBookingState, setSyncBookingState] = useState("initial");
  const [status, setStatus] = useState("");
  const [reference_no, setReference_no] = useState([]);
  const [multi_mode_reference_no, setMulti_mode_reference_no] = useState("");
  const [supplierCost, setSupplierCost] = useState("");
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<any>([]);
  const [error, setAgreeError] = useState<any>({});
  const [form, setFormField] = useBookingForm();

  const [clientSecret, setClientSecret] = useState("");
  const [stripePaymentIntent, setStripePaymentIntent] = useState("");

  // console.log(site, 'site details')

  // TALKSOLUTIONS
  const [talksolutionCode, setTalksolutionCode] = useState("");

  // TRUSTPAYMENT
  const [trustPaymentCode, setTrustPaymentCode] = useState("");
  const [trustPaymentTimeStamp, setTrustPaymentTimeStamp] = useState("");

  // TAKEPAYMENTDATA
  const [takepaymentData, setTakepaymentData] = useState();

  type revoloteObj = {
    id: any
  }
  // REVOLUTE PAYMENT
  const [revolutepaymentData, setRevolutePaymentData] = useState();

  // WORLDPAY
  const [worldpayState, setWorldpayState] = useState("initial");
  const [worldpaySession, setWorldpaySession] = useState("");
  const [worldpayRedirectUrl, setWorldpayRedirectUrl] = useState("");
  // PAYPAL SETTING
  const [isForm, setIsForm] = useState(false);
  const [isVehicle, setIsVehicle] = useState(false);

  const intentRef = React.useRef(false);

  const fetchData = async () => {
    let response = await createIntent({
      key: apiKey,
      amount: total,
      opitech_payment: product?.opitech_payment,
    });

    if (response.client_secret) {
      setClientSecret(response?.client_secret);
      setStripePaymentIntent(response?.payment_intent);
    } else {
      setStatus(response?.message);
      setClientSecret("");
      setStripePaymentIntent("");
    }
  };

  useEffect(() => {
    if (intentRef.current) return;
    intentRef.current = true;
    if (site?.stripe) {
      if (!stripePaymentIntent) {
        fetchData();
      }
    }
  }, [stripePaymentIntent]);

  useEffect(() => {
    vehicles?.map((vehicle) => {
      const { make, model, color, reg_no } = vehicle;
      if (make.length && model.length && color.length && reg_no.length) {
        setIsVehicle(true);
      }
    });
    if (
      form.title.length &&
      form.first_name.length &&
      form.last_name.length &&
      form.contact_no.length &&
      form.email.length &&
      syncBookingState === "initial"
    ) {
      setIsForm(true);
      const delayInterval = setTimeout(() => {
        handleSyncBooking();
      }, 3000);
      return () => clearTimeout(delayInterval);
    }
  }, [form, vehicles, syncBookingState]);
  useEffect(() => {
    let quoteAmount = parseFloat(product.price);
    // @ts-ignore
    setSupplierCost(vehicles?.length * quoteAmount);
  }, [vehicles, product.price]);

  const handleSyncBooking = async (paymentType = "") => {
    setSyncBookingState("triggered");
    setState("loading");
    setStatus("");

    //@ts-ignore
    form.vehicles = vehicles;
    const details = {
      key: apiKey,
      quote: `${product.quote ? product.quote : ""}`,
      token: `${product.token ? product.token : ""}`,
      multi_mode_reference_no,
      reference_no,
      status: "0",
      departure: moment(query.departure).format("DD-MM-yyyy HH:mm"),
      arrival: moment(query.arrival).format("DD-MM-yyyy HH:mm"),
      sku: product?.sku,
      ...form,
      amount: product?.price,
      discount_amount: product.discount || "0.00",
      discount_code: query?.promocode?.toString() || "",
      admin_charges: product.admin_charges,
      cancellation_status: cancellation ? "1" : "0",
      sms_confirmation: sms ? "1" : "0",
    };

    try {
      if (multi_mode_reference_no.length === 0 && reference_no.length === 0) {
        //@ts-ignore
        const storeResponse = await storeBooking(details);
        if (
          storeResponse.data?.reference_no &&
          storeResponse.data?.multi_mode_reference_no
        ) {
          if (site?.stripe) {
            await updateIntent({
              key: apiKey,
              payment_intent: stripePaymentIntent,
              multi_mode_reference_no:
                storeResponse.data?.multi_mode_reference_no,
              reference_no: storeResponse.data?.reference_no,
              amount: total,
              opitech_payment: product?.opitech_payment,
            });
          }

          // Talksolution
          if (site?.talksolution) {
            const code = await getEncryptedCode({
              talksolution: site.talksolution,
              multiModeReference: storeResponse.data?.multi_mode_reference_no,
              amount: total,
              email: form?.email,
              firstName: form?.first_name,
              lastName: form?.last_name,
              successUrl: `${domainUrl}/talksolution-booking-confirmation?bookingReference=${storeResponse.data?.multi_mode_reference_no
                }&reference_no=${storeResponse.data?.reference_no
                }&transactionID=&suppliercost=${parseFloat(supplierCost) * 0.25
                }&name=${form.first_name}${form.last_name}&email=${form.email
                }&mobile=${form.contact_no}&totalamount=${total.toFixed(
                  2
                )}&airport=${airport.label}&service=${product?.type
                }&discountCode=${query?.promocode}`,
              failureUrl: `${domainUrl}/talksolution-booking-failure?bookingReference=${storeResponse.data?.multi_mode_reference_no
                }&reference_no=${storeResponse.data?.reference_no
                }&transactionID=&suppliercost=${parseFloat(supplierCost) * 0.25
                }&name=${form.first_name}${form.last_name}&email=${form.email
                }&mobile=${form.contact_no}&totalamount=${total.toFixed(
                  2
                )}&airport=${airport.label}&service=${product?.type
                }&discountCode=${query?.promocode}`,
            });
            setTalksolutionCode(code);
          }

          // TrustPayment
          if (site?.trustpayment) {
            const trustPaymentResponse = await getTrustPaymentEncryptedCode({
              apiKey: apiKey,
              amount: total,
            });
            setTrustPaymentCode(trustPaymentResponse?.code);
            setTrustPaymentTimeStamp(trustPaymentResponse?.timestamp)
          }

          // Revolut Payment
          if (site?.revolut) {
            const revoluteResponse = await createRevoluteOrder({
              apiKey: apiKey,
              amount: total,
              reference: storeResponse.data?.multi_mode_reference_no
            });

            setRevolutePaymentData(revoluteResponse);
          }


          //TakePayment
          if (site?.takepayment) {
            const takepaymentResponse = await getTakepaymentSignature({
              referenceNo: storeResponse?.data?.reference_no,
              multiModeReference: storeResponse.data?.multi_mode_reference_no,
              amount: total,
              redirectUrl: `${domainUrl}/takepayment-booking-confirmation?suppliercost=${parseFloat(supplierCost) * 0.25
                }&name=${form.first_name}${form.last_name}&email=${form.email
                }&mobile=${form.contact_no}&totalamount=${total.toFixed(
                  2
                )}&airport=${airport.label}&service=${product?.type
                }&discountCode=${query?.promocode}`,
            });
            setTakepaymentData(takepaymentResponse);
          }
          setMulti_mode_reference_no(
            storeResponse.data?.multi_mode_reference_no
          );
          //@ts-ignore
          setReference_no(storeResponse.data?.reference_no);

          return storeResponse?.data;
        }
      } else {
        //@ts-ignore
        // if (errors.state === "validated") {
        const updateResponse = await updateBooking({
          key: apiKey,
          quote: `${product.quote ? product.quote : ""}`,
          token: `${product.token ? product.token : ""}`,
          multi_mode_reference_no,
          status: "0",
          departure: moment(query.departure).format("DD-MM-yyyy HH:mm"),
          arrival: moment(query.arrival).format("DD-MM-yyyy HH:mm"),
          sku: product?.sku,
          ...form,
          amount: product?.price,
          discount_amount: product.discount || "0.00",
          discount_code: query?.promocode?.toString() || "",
          admin_charges: product?.admin_charges,
          cancellation_status: cancellation ? "1" : "0",
          sms_confirmation: sms ? "1" : "0",
        });
        if (
          updateResponse.data?.reference_no &&
          updateResponse.data?.multi_mode_reference_no
        ) {
          if (site?.stripe) {
            await updateIntent({
              key: apiKey,
              payment_intent: stripePaymentIntent,
              multi_mode_reference_no:
                updateResponse.data?.multi_mode_reference_no,
              reference_no: updateResponse.data?.reference_no,
              amount: total,
              opitech_payment: product?.opitech_payment,
            });
          }

          // Talksolution
          if (site?.talksolution) {
            const code = await getEncryptedCode({
              talksolution: site.talksolution,
              multiModeReference: updateResponse.data?.multi_mode_reference_no,
              amount: total,
              email: form?.email,
              firstName: form?.first_name,
              lastName: form?.last_name,
              successUrl: `${domainUrl}/talksolution-booking-confirmation?bookingReference=${updateResponse.data?.multi_mode_reference_no
                }&reference_no=${updateResponse.data?.reference_no
                }&transactionID=&suppliercost=${parseFloat(supplierCost) * 0.25
                }&name=${form.first_name}${form.last_name}&email=${form.email
                }&mobile=${form.contact_no}&totalamount=${total.toFixed(
                  2
                )}&airport=${airport.label}&service=${product?.type
                }&discountCode=${query?.promocode}`,
              failureUrl: `${domainUrl}/talksolution-booking-failure?bookingReference=${updateResponse.data?.multi_mode_reference_no
                }&reference_no=${updateResponse.data?.reference_no
                }&transactionID=&suppliercost=${parseFloat(supplierCost) * 0.25
                }&name=${form.first_name}${form.last_name}&email=${form.email
                }&mobile=${form.contact_no}&totalamount=${total.toFixed(
                  2
                )}&airport=${airport.label}&service=${product?.type
                }&discountCode=${query?.promocode}`,
            });
            setTalksolutionCode(code);
          }
          // End Talksolution

          // TrustPayment
          if (site?.trustpayment) {
            const trustPaymentResponse = await getEncryptedCode({
              talksolution: site.talksolution,
              multiModeReference: updateResponse.data?.multi_mode_reference_no,
              amount: total,
              email: form?.email,
              firstName: form?.first_name,
              lastName: form?.last_name,
              successUrl: `${domainUrl}/talksolution-booking-confirmation?bookingReference=${updateResponse.data?.multi_mode_reference_no
                }&reference_no=${updateResponse.data?.reference_no
                }&transactionID=&suppliercost=${parseFloat(supplierCost) * 0.25
                }&name=${form.first_name}${form.last_name}&email=${form.email
                }&mobile=${form.contact_no}&totalamount=${total.toFixed(
                  2
                )}&airport=${airport.label}&service=${product?.type
                }&discountCode=${query?.promocode}`,
              failureUrl: `${domainUrl}/talksolution-booking-failure?bookingReference=${updateResponse.data?.multi_mode_reference_no
                }&reference_no=${updateResponse.data?.reference_no
                }&transactionID=&suppliercost=${parseFloat(supplierCost) * 0.25
                }&name=${form.first_name}${form.last_name}&email=${form.email
                }&mobile=${form.contact_no}&totalamount=${total.toFixed(
                  2
                )}&airport=${airport.label}&service=${product?.type
                }&discountCode=${query?.promocode}`,
            });
            setTrustPaymentCode(trustPaymentResponse?.code);
            setTrustPaymentTimeStamp(trustPaymentResponse?.timestamp);
          }
          // End TrustPayment

          if (site?.revolut) {
            const revoluteResponse = await updateRevoluteOrder({
              apiKey: apiKey,
              amount: total,
              //@ts-ignore
              order_id: revolutepaymentData?.id,
              reference: updateResponse.data?.multi_mode_reference_no
            });

            setRevolutePaymentData(revoluteResponse);
          }

          // Takepayment
          if (site?.takepayment) {
            const takepaymentResponse = await getTakepaymentSignature({
              referenceNo: updateResponse?.data?.reference_no,
              multiModeReference: updateResponse.data?.multi_mode_reference_no,
              amount: total,
              redirectUrl: `${domainUrl}/takepayment-booking-confirmation?suppliercost=${parseFloat(supplierCost) * 0.25
                }&name=${form.first_name}${form.last_name}&email=${form.email
                }&mobile=${form.contact_no}&totalamount=${total.toFixed(
                  2
                )}&airport=${airport.label}&service=${product?.type
                }&discountCode=`,
            });
            setTakepaymentData(takepaymentResponse);
          }
          // End Takepayment

          // Start Worldpay
          if (site?.worldpay) {
            const worldpayResponse = await getWorldpaySession({
              key: apiKey,
              customerName: form?.first_name + " " + form?.last_name,
              customerEmail: form?.email,
              customerMobile: form?.contact_no,
              reference_no: updateResponse.data?.reference_no,
              multi_mode_reference_no:
                updateResponse.data?.multi_mode_reference_no,
              amount: total,
              storeUrl: `${domainUrl}/worldpay-booking-confirmation?bookingReference=${updateResponse.data?.multi_mode_reference_no}&reference_no=${updateResponse.data?.reference_no}`,
              notifyUrl: `${domainUrl}/worldpay-booking-response?bookingReference=${updateResponse.data?.multi_mode_reference_no}&reference_no=${updateResponse.data?.reference_no}`,
              cancelUrl: `${domainUrl}/worldpay-booking-cancel?bookingReference=${updateResponse.data?.multi_mode_reference_no}&reference_no=${updateResponse.data?.reference_no}`,
            });
            if (worldpayResponse && worldpayResponse.status === "SUCCESS") {
              setWorldpaySession(worldpayResponse?.sessionId);
              setWorldpayRedirectUrl(worldpayResponse?.redirectUrl);
              setWorldpayState("success");
              if (paymentType === "worldpay") {
                if (typeof window !== "undefined") {
                  window.location.assign(worldpayResponse?.redirectUrl);
                }
              }
            } else if (
              worldpayResponse &&
              worldpayResponse.status === "FAILED"
            ) {
              setResponseError(worldpayResponse?.reasonMessage);
              setWorldpayState("processedButFailed");
            } else {
              setResponseError(
                "Something went wrong with the Payment Gateway. Please try again.."
              );
              setWorldpayState("processedButFailed");
            }
          }
          // End Worldpay

          setMulti_mode_reference_no(
            updateResponse.data?.multi_mode_reference_no
          );
          setReference_no(updateResponse.data?.reference_no);

          return updateResponse?.data;
        } else {
          setResponseError(updateResponse.message);
          return;
        }
      }
      setState("success");
    } catch (error: any) {
      setState("error");
      setStatus(error.message);
    }
  };

  const handleValidate = () => {
    let errorResponse = validateBookingForm(form, vehicles, agree);
    setErrors(errorResponse.errors);
    // setValidationErrorState(errorResponse?.state);

    if (errorResponse?.errors.length > 0 && errorResponse?.state === "error") {
      errorResponse?.errors.map((error: any) => {
        toast.error(error?.message, {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
        });
      });
      return false;
    } else {
      return true;
    }
  };

  const handleChange = (e: React.SyntheticEvent, index: number) => {
    let vehicleArray = [...vehicles];
    let vehicleObj = vehicleArray[index];
    // @ts-ignore
    vehicleObj[e.target.name] = e.target.value;
    setVehicles(vehicleArray);
  };

  const handleVehicleDiv = (e: React.SyntheticEvent) => {
    e.preventDefault();
    //@ts-ignore
    setVehicles((vehicles) => [
      ...vehicles,
      {
        model: "TBC",
        color: "TBC",
        make: "TBC",
        reg_no: "TBC",
      },
    ]);
  };

  const handleRemoveVehicle = (e: React.SyntheticEvent, index: number) => {
    e.preventDefault();
    //@ts-ignore
    let vehicleArray = [...vehicles];
    vehicleArray.splice(index, 1);
    setVehicles(vehicleArray);
  };

  return (
    <div className="booking-form-container flex-[2_1_0%] lg:mr-[30px] mr-0">
      {/* ToastContainer */}
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      {/* End Toast Container */}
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
      <div className="contact-travel-detail flex flex-col bg-white shadow-[0_3px_13px_#00000029] border border-primary p-5 mb-5 rounded-[9px]">
        <UserDetail form={form} setFormField={setFormField} errors={errors} />
        <TravelDetail
          form={form}
          setFormField={setFormField}
          terminal={airport.terminal}
        />
      </div>
      {vehicles?.map((vehicle, index) => {
        return (
          <VehicleDetail
            key={index}
            id={index}
            index={index}
            vehicles={vehicles}
            setVehicles={setVehicles}
            setAgree={setAgree}
            handleChange={(e) => handleChange(e, index)}
            errors={errors}
            handleVehicleDiv={handleVehicleDiv}
            handleRemoveVehicle={handleRemoveVehicle}
            product={product}
          />
        );
      })}
      <div className="sms-and-cancellation bg-white shadow-[0_3px_13px_#00000029] border border-primary p-5 mb-5 rounded-[9px]">
        {product.sms_charges ? (
          <div className="sms-label mb-4">
            <label className="text-[14px] font-semibold text-[#2e2e2e] flex items-center">
              <input
                type="checkbox"
                checked={sms}
                onChange={() => setSms(!sms)}
                className="w-[17px] h-[17px] mr-2 flex-[0.03_0_0%]"
              />
              <span className="flex-1">
                Text Message Confirmation - (UK mobiles only) £0.99
              </span>
            </label>
          </div>
        ) : null}
        {product.cancellation_charges ? (
          <div className="sms-label">
            <label className="text-[14px] font-semibold text-[#2e2e2e] flex items-center">
              <input
                type="checkbox"
                checked={cancellation}
                onChange={() => setCancellation(!cancellation)}
                className="w-[17px] h-[17px] mr-2 flex-[0.03_0_0%]"
              />
              <span className="flex-1">
                Cancellation Cover - Protect your booking if you need to cancel
                or amend in future £2.00
              </span>
            </label>
          </div>
        ) : null}
      </div>
      <div className="payments-container bg-white shadow-[0_3px_13px_#00000029] border border-primary p-5 my-5 rounded-[9px]">
        <div
          className={
            reference_no.length > 0 && isVehicle
              ? "accept-content"
              : "opacity-60 pointer-events-none"
          }
        >
          <label className="text-[14px] font-semibold flex items-center">
            <input
              type="checkbox"
              name="checkbox"
              onChange={() => {
                setAgree(!agree);
              }}
              checked={agree}
              className="w-[15px] h-[15px] mr-3"
              disabled={!reference_no.length}
            />
            I agree to the terms & conditions!
          </label>
          {error?.agree?.length ? (
            <p className="text-[13px] text-[#FF0909] font-medium mt-2">
              {error.agree}
            </p>
          ) : null}
        </div>

        {site?.stripe ? (
          clientSecret ? (
            <StripePay
              multiModeReference={multi_mode_reference_no}
              reference_no={reference_no}
              handleSyncBooking={handleSyncBooking}
              total={total}
              clientSecret={clientSecret}
              stripePaymentIntent={stripePaymentIntent}
              stripePromise={stripePromise}
              firstName={form?.first_name}
              lastName={form?.last_name}
              email={form?.email}
              mobile={form?.contact_no}
              airport={airport.label}
              discountCode={query?.promocode}
              handleValidate={handleValidate}
              opitech={product?.opitech_payment}
              responseError={responseError}
              service={product?.type}
              supplierCost={parseFloat(supplierCost) * 0.25}
            />
          ) : null
        ) : null}

        {/* TALKSOLUTION */}

        {site?.talksolution ? (
          <TalsolutionForm
            code={talksolutionCode}
            site={site}
            multiModeReference={multi_mode_reference_no}
            reference_no={reference_no}
            handleSyncBooking={handleSyncBooking}
            total={total}
            firstName={form?.first_name}
            lastName={form?.last_name}
            email={form?.email}
            mobile={form?.contact_no}
            airport={airport.label}
            discountCode={query?.promocode}
            handleValidate={handleValidate}
            responseError={responseError}
            service={product?.type}
            supplierCost={parseFloat(supplierCost) * 0.25}
            successUrl={`${domainUrl}/talksolution-booking-confirmation?bookingReference=${multi_mode_reference_no}&reference_no=${reference_no}&transactionID=&suppliercost=${parseFloat(supplierCost) * 0.25
              }&name=${form.first_name}${form.last_name}&email=${form.email
              }&mobile=${form.contact_no}&totalamount=${total.toFixed(
                2
              )}&airport=${airport.label}&service=${product?.type}&discountCode=${query?.promocode
              }`}
            failureUrl={`${domainUrl}/talksolution-booking-failure?bookingReference=${multi_mode_reference_no}&reference_no=${reference_no}&transactionID=&suppliercost=${parseFloat(supplierCost) * 0.25
              }&name=${form.first_name}${form.last_name}&email=${form.email
              }&mobile=${form.contact_no}&totalamount=${total.toFixed(
                2
              )}&airport=${airport.label}&service=${product?.type}&discountCode=${query?.promocode
              }`}
          />
        ) : null}

        {/* END TALKSOLUTION */}

        {/* TRUSTPAYMENT */}

        {site?.trustpayment ? (
          <TrustPaymentForm
            code={trustPaymentCode}
            timestamp={trustPaymentTimeStamp}
            site={site}
            multiModeReference={multi_mode_reference_no}
            reference_no={reference_no}
            handleSyncBooking={handleSyncBooking}
            total={total}
            firstName={form?.first_name}
            lastName={form?.last_name}
            email={form?.email}
            mobile={form?.contact_no}
            airport={airport.label}
            discountCode={query?.promocode}
            handleValidate={handleValidate}
            responseError={responseError}
            service={product?.type}
            supplierCost={parseFloat(supplierCost) * 0.25}
            successUrl={`${domainUrl}/trustpayment-booking-confirmation?bookingReference=${multi_mode_reference_no}&reference_no=${reference_no}`}
            failureUrl={`${domainUrl}/trustpayment-booking-failure?bookingReference=${multi_mode_reference_no}&reference_no=${reference_no}`}
          />
        ) : null}

        {/* END TRUSTPAYMENT */}


        {/* REVOLUTE */}

        {site?.revolut ? (
          <RevoluteForm
            orderObj={revolutepaymentData}
            site={site}
            multiModeReference={multi_mode_reference_no}
            reference_no={reference_no}
            handleSyncBooking={handleSyncBooking}
            total={total}
            firstName={form?.first_name}
            lastName={form?.last_name}
            email={form?.email}
            mobile={form?.contact_no}
            airport={airport.label}
            discountCode={query?.promocode}
            handleValidate={handleValidate}
            responseError={responseError}
            service={product?.type}
            supplierCost={parseFloat(supplierCost) * 0.25}
          />
        ) : null}

        {/* END REVOLUTE */}



        {/* TAKEPAYMENT */}
        {site?.takepayment ? (
          <TakepaymentForm
            takepaymentData={takepaymentData}
            site={site}
            multiModeReference={multi_mode_reference_no}
            reference_no={reference_no}
            handleSyncBooking={handleSyncBooking}
            total={total}
            firstName={form?.first_name}
            lastName={form?.last_name}
            email={form?.email}
            mobile={form?.contact_no}
            airport={airport.label}
            discountCode={query?.promocode}
            handleValidate={handleValidate}
            responseError={responseError}
            service={product?.type}
            supplierCost={parseFloat(supplierCost) * 0.25}
          />
        ) : null}

        {/* END TAKEPAYMENT */}

        {/* WORLDPAY */}
        {site?.worldpay ? (
          <WorldpayForm
            worldpaySession={worldpaySession}
            worldpayRedirectUrl={worldpayRedirectUrl}
            site={site}
            multiModeReference={multi_mode_reference_no}
            reference_no={reference_no}
            handleSyncBooking={handleSyncBooking}
            total={total}
            firstName={form?.first_name}
            lastName={form?.last_name}
            email={form?.email}
            mobile={form?.contact_no}
            airport={airport.label}
            discountCode={query?.promocode}
            handleValidate={handleValidate}
            responseError={responseError}
            service={product?.type}
            supplierCost={parseFloat(supplierCost) * 0.25}
            worldpayState={worldpayState}
            setWorldpayState={setWorldpayState}
          />
        ) : null}
        {/* END WORLDPAY */}
        {/* PAYPAL */}
        {site?.paypal ? (
          <PaypalForm
            multiModeReference={multi_mode_reference_no}
            reference_no={reference_no}
            handleSyncBooking={handleSyncBooking}
            total={total}
            firstName={form?.first_name}
            lastName={form?.last_name}
            email={form?.email}
            mobile={form?.contact_no}
            airport={airport.label}
            discountCode={query?.promocode}
            handleValidate={handleValidate}
            responseError={responseError}
            service={product?.type}
            supplierCost={parseFloat(supplierCost) * 0.25}
            currency="GBP"
            form={form}
            agree={agree}
            clientId={site?.paypal?.client_id}
            vehicles={vehicles}
          />
        ) : null}
        {/* END PAYPAL */}
      </div>
    </div>
  );
};

export default BookingForm;
