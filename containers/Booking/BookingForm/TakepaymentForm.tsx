import React, {useEffect, useRef, useState} from 'react';
import {useRouter} from 'next/router';

import { ColorRing } from "react-loader-spinner";
import domainUrl from '../../../common/config/domainUrl';
import {SiteObject} from '../../../common/@types/site';

interface TakepaymentFormProps {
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
  takepaymentData: any;
}

// eslint-disable-next-line react/display-name
const TakepaymentForm = ({
  takepaymentData,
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
}: TakepaymentFormProps) => {
  const {takepayment} = site;
  let router = useRouter();
  const [state, setState] = useState('initial');
  const [status, setStatus] = useState('');
  const [submit, setSubmit] = useState(false);
  const formRef = useRef(null);

  useEffect(() => {
    if (submit && state === 'success') {
      //@ts-ignore
      formRef.current.submit();
    }
  }, [submit, state]);

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    let validationStatus = handleValidate();

    if (responseError.length > 0) {
      setState('error');
      setStatus('error');
      return;
    }

    if (validationStatus) {
      setState('loading');
      setStatus('');
      let response = await handleSyncBooking();
      if (response?.reference_no?.length) {
        setSubmit(true);
        setState('success');
      } else {
        setState('error');
        setStatus('error');
        return;
      }
    }
  };

  return (
    <form
      ref={formRef}
      action={
        takepayment?.checkoutType === '1'
          ? takepayment?.url + '/paymentform/'
          : takepayment?.url + '/direct/'
      }
      method="post"
    >
      <input
        type="hidden"
        name="merchantID"
        value={takepaymentData?.merchantID}
      />
      <input
        type="hidden"
        name="merchantSecret"
        value={takepaymentData?.merchantSecret}
      />
      <input type="hidden" name="action" value={takepaymentData?.action} />
      <input type="hidden" name="type" value={takepaymentData?.type} />
      <input
        type="hidden"
        name="countryCode"
        value={takepaymentData?.countryCode}
      />
      <input
        type="hidden"
        name="currencyCode"
        value={takepaymentData?.currencyCode}
      />
      <input type="hidden" name="amount" value={takepaymentData?.amount} />
      <input type="hidden" name="orderRef" value={takepaymentData?.orderRef} />
      <input
        type="hidden"
        name="formResponsive"
        value={takepaymentData?.formResponsive}
      />
      <input
        type="hidden"
        name="redirectURL"
        value={takepaymentData?.redirectURL}
      />
      <input
        type="hidden"
        name="transactionUnique"
        value={takepaymentData?.transactionUnique}
      />
      <input
        type="hidden"
        name="signature"
        value={takepaymentData?.signature}
      />

      <div
        style={{
          border: 'none',
          marginTop: 0,
          paddingTop: 0,
        }}
        id="payment-form"
      >
        <div className="btn-container flex items-center justify-center py-10 ">
          <button
            // disabled={!multiModeReference && !code ? true : false}
            className="credit-card-btn payment-btn w-[95%] text-base  py-3 px-5 bg-secondary text-white font-medium rounded flex items-center justify-center"
            type="button"
          
            onClick={handleSubmit}
            disabled={!reference_no?.length}
          >
            {state === 'loading' ? (
              <ColorRing
              height="40"
              width="40"
              colors={["#fff", "#fff", "#fff", "#fff", "#fff"]}
              visible={true}
              ariaLabel="rings-loading"
            />
            ) : (
              <span>
                
                Pay By Card
              </span>
            )}
          </button>
        </div>
      </div>
    </form>
  );
};

export default TakepaymentForm;
