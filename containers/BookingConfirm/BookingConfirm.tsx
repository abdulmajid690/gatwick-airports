import Image from "next/image";
import { useRouter } from "next/router";

// react icons
import { FaCar } from "react-icons/fa";
import { BsCheckCircle } from "react-icons/bs";
import { BookingObject } from "../../common/@types/booking";
import SuccessBookingSummary from "./SuccessBookingSummary/SuccessBookingSummary";
import Link from "next/link";
import calculateTotalBookingAmount from '@/common/libs/calculateTotalBookingAmount';

interface ConfirmProps {
  bookingDetails: BookingObject[];
}

const BookingConfirm = ({ bookingDetails }: ConfirmProps) => {
  const { query } = useRouter();
  let totalPrice = calculateTotalBookingAmount(bookingDetails);

  return (
    <div className="success-row container mx-auto md:px-10 px-5 my-10">
      <div className="confirmation-detail">
        <div className="img flex items-center justify-center mb-5">
          <BsCheckCircle className="text-[100px] text-primary" />
        </div>
        <div className="confirm-alert text-center py-3">
          <p className="green-text md:text-[20px] text-sm text-primary">
            Your parking booking has been completed successfully. Booking
            Reference <span className="bold">{query?.bookingReference}</span>
          </p>
        </div>
        {bookingDetails?.map((booking: any) => {
          return (
            <SuccessBookingSummary key={booking.id} bookingDetails={booking} />
          );
        })}
        <div className="btn-container flex sm:flex-row flex-col-reverse items-center justify-between py-10">
          <Link
            href="/"
            className="another-book-btn flex items-center justify-between text-white bg-primary p-3 w-[225px] rounded"
          >
            <FaCar className="text-[18px]" /> Book Another Vehicle
          </Link>
          <div className="total-amount md:w-2/6 sm:w-3/6 w-full bg-[#2e2e2e] px-3 py-2 flex items-center justify-between rounded sm:mb-0 mb-3">
            <h3 className="small:text-2xl text-[18px] text-white font-semibold capitalize">
              total amount:
            </h3>
            <h2 className="small:text-3xl text-[22px] text-white font-semibold">
              {`£ ${totalPrice.toFixed(2)}`}
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirm;
