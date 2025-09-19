import React from 'react';
import apiKey from '../common/config/apiKey';
import ErrorPage from '@/common/Components/ErrorPage/ErrorPage';
import fetchBooking from '../common/libs/fetchBooking';
import updatePayment from '../common/libs/updatePayment';

interface SSRProps {
  query: Record<string, string>;
}

interface ProcessProps {
  status: string;
}

const ProcessPaypal = ({status}: ProcessProps) => {
  return <ErrorPage message="Something went wrong" description={status} />;
};

export async function getServerSideProps({query}: SSRProps) {
  let state;
  let status = '';
  const booking = await fetchBooking(query.reference || '');

  let bookingReference: any = [];
  if (booking.length) {
    booking.map((ref: any) => bookingReference.push(ref.reference_no));
  }

  // @ts-ignore
  try {
    return {
      redirect: {
        permanent: false,
        destination: `/success?${new URLSearchParams({
          bookingReference: query.reference as string,
          reference_no: bookingReference as any,
          name: `${query?.name}`,
          email: query?.email,
          mobile: query?.mobile,
          airport: query?.airport,
          totalamount: query?.amount,
          transactionID: query?.transactionId as string,
          discountCode: query?.discountCode,
          paymentMethod: 'Paypal',
        })}`,
      },
    };
  } catch (e: any) {
    state = 'error';
    status = e.message;
  }
  return {
    props: {
      status,
      state,
    },
  };
}

export default ProcessPaypal;
