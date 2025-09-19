import { useRouter } from "next/router";
import React, { useState } from "react";
import "react-responsive-modal/styles.css";
import Modal from "react-responsive-modal";
import DropOffProcedure from "./DropOffProcedure";
import InfoNav from "./InfoNav";
import Overview from "./Overview";
import PickUpProcedure from "./PickUpProcedure";
import Reviews from "./Reviews";
import TermsNConditions from "./TermsNConditions";
import { ProductObject } from "../../@types/product";
import Image from "next/image";

// react icons
import { BsStarFill } from "react-icons/bs";

// import images
import thumbUp from "@/common/images/thumb-up.png";

const contents: Record<string, (product: ProductObject) => JSX.Element> = {
  overview: (product) => <Overview product={product} />,
  dropoffprocedure: (product) => <DropOffProcedure product={product} />,
  pickupprocedure: (product) => <PickUpProcedure product={product} />,
  reviews: (product) => <Reviews product={product} />,
  termsnconditions: (product) => <TermsNConditions product={product} />,
};

interface MoreInfoProps {
  product: ProductObject;
  open: boolean;
  setOpen: (value: boolean) => void;
  setClicked: (value: boolean) => void;
}

function MoreInfo({ product, open, setOpen, setClicked }: MoreInfoProps) {
  const { query, push } = useRouter();
  const [content, setContent] = useState("overview");

  const rating = parseFloat(product.average_rating);

  const handleBookNow = () => {
    setClicked(true);
    push(
      `/booking?${new URLSearchParams({
        ...query,
        product: product?.sku.toString(),
      })}`
    );
  };

  return (
    <div className="moreinfo-container">
      <div className="info-wrapper">
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          classNames={{
            modal: "customModal",
          }}
          center
          blockScroll
        >
          <div className="summary bg-white flex items-center justify-between md:flex-row flex-col py-5 px-3 relative">
            <div className="title flex flex-col items-center flex-1">
              <h2 className="text-primary text-center md:text-base text-sm font-semibold mb-3">
                {product.name}
              </h2>
              {product.offer ? (
                <div className="offer flex items-center justify-around bg-primary w-4/6 mx-auto rounded-[3px] py-3 mb-4">
                  <p className="text-sm text-white capitalize font-light">
                    {product.offer}
                  </p>
                  <Image src={thumbUp} alt="recommended" className="w-[20px]" />
                </div>
              ) : null}
              {product.average_rating ? (
                <div className="stars flex items-center">
                  {[...Array(5)].map((_, index) => {
                    return (
                      <BsStarFill
                        key={index}
                        className={
                          Math.floor(rating) > index
                            ? "text-base text-secondary mr-[3px]"
                            : "text-base text-darkGray mr-[3px]"
                        }
                      />
                    );
                  })}
                </div>
              ) : null}
            </div>
            <div className="product-image flex justify-center flex-1 px-5 md:mt-0 mt-3">
              <Image
                src={product.image}
                alt={product.name}
                className="w-4/6"
                width={20}
                height={20}
              />
            </div>
            <div className="booking-and-amount flex flex-col items-center flex-1 md:w-full sm:w-4/6 w-full md:mt-0 mt-3">
              <h4 className="text-3xl font-bold mb-3">£ {product.price}</h4>
              <button
                className="text-base text-white font-semibold bg-secondary py-[9px] px-10 capitalize rounded-[25px] shadow-[0_3px_3px_#0000007A]"
                onClick={handleBookNow}
              >
                Book now
              </button>
            </div>
          </div>
          <div className="moreinfo-row flex items-start md:flex-row flex-col bg-white py-5 px-3 mt-5">
            <InfoNav content={content} setContent={setContent} />
            <div className="content flex-[2.5_1_0%] md:ml-5 ml-0 h-[400px] overflow-y-scroll">
              {contents[content](product)}
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
}

export default MoreInfo;
