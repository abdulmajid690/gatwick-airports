import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import { BookingFrom } from "../../../hooks/useBookingForm";
import { VehicleObject } from "../../../common/@types/vehicle";
// import {DisableDiv} from './BookingForm.style';

// This values are the props in the UI
const style = {
  color: "gold",
  height: 55,
  label: "paypal",
  layout: "horizontal",
  shape: "rect",
  tagline: false,
} as const;

interface PaypalFormProps {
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
  currency: string;
  form: BookingFrom;
  agree: boolean;
  clientId: string;
  vehicles: VehicleObject[];
}

// Custom component to wrap the PayPalButtons and handle currency changes
const PaypalForm = ({
  reference_no,
  multiModeReference,
  handleSyncBooking,
  handleValidate,
  responseError,
  total,
  currency,
  firstName,
  lastName,
  email,
  mobile,
  discountCode,
  airport,
  form,
  agree,
  clientId,
  vehicles,
}: PaypalFormProps) => {
  const [state, setState] = useState("initial");
  const [status, setStatus] = useState("");

  const [approveState, setApproveState] = useState("initial");
  const router = useRouter();

  let createOrderFunction = async (data: any, actions: any): Promise<any> => {
    return actions.order.create({
      purchase_units: [
        {
          reference_id: multiModeReference,
          description: multiModeReference,
          amount: {
            value: total.toFixed(2),
          },
        },
      ],
    });
  };

  let handleApproveOrderFunction = async (
    data: any,
    actions: any
  ): Promise<any> => {
    return actions.order.capture().then(function () {
      setState("initial");
      setApproveState("loading");
      // Your code here after capture the order
      router.push(
        `/process-paypal?reference=${multiModeReference}&transactionId=${
          data?.orderID
        }&amount=${total.toFixed(2)}&name=${
          firstName + " " + lastName
        }&email=${email}&mobile=${mobile}&airport=${airport}&discountCode=${discountCode}`
      );
    });
  };

  const handlePaypalClickFunction = async (
    data: any,
    actions: any
  ): Promise<any> => {
    let validationStatus = handleValidate();
    if (!validationStatus) {
      setState("error");
      setStatus("Your form has issues please fix the form to continue.....");
      return actions.reject();
    } else {
      setState("loading");
      setStatus("");
      const response = await handleSyncBooking("paypal");
      return response;
    }
  };

  const handleErrorFunction = (error: any) => {
    setState("error");
    setStatus(
      error
        ? JSON.stringify(error)
        : "An Error Occured while taking payment, Please reload and try again"
    );
  };

  return (
    <>
      {approveState === "loading" ? (
        <div
          style={{
            marginTop: 20,
            textAlign: "center",
            fontSize: "13px",
          }}
          className="alert alert-info alert-dismissible fade show"
        >
          <strong>PROCESSING THE PAYMENT PLEASE WAIT FOR A WHILE.......</strong>
        </div>
      ) : null}
      <div
        style={{
          width: "95%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            width: "100%",
            minHeight: "50px",
          }}
        >
          <PayPalScriptProvider
            //@ts-ignore
            options={{
              "client-id": clientId,
              components: "buttons",
              currency: "GBP",
            }}
          >
            {approveState === "initial" && (
              <PayPalButtons
                style={style}
                disabled={!agree}
                fundingSource={undefined}
                forceReRender={[
                  total,
                  currency,
                  multiModeReference,
                  agree,
                  form,
                  vehicles,
                ]}
                onClick={(data, actions) =>
                  handlePaypalClickFunction(data, actions)
                }
                createOrder={(data, actions) =>
                  createOrderFunction(data, actions)
                }
                onApprove={(data, actions) =>
                  handleApproveOrderFunction(data, actions)
                }
                onError={(error) => handleErrorFunction(error)}
              />
            )}
          </PayPalScriptProvider>

          {state === "error" ? (
            <div
              style={{
                marginTop: 20,
                textAlign: "center",
                fontSize: "13px",
              }}
              className="alert alert-danger alert-dismissible fade show"
            >
              <strong>{status}</strong>
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
};

export default PaypalForm;
