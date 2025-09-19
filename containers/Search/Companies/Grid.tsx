import React, { useState } from "react";
import { ProductObject } from "../../../common/@types/product";
import Image from "next/image";
import parse from "html-react-parser";
import { useRouter } from "next/router";
import MoreInfo from "../../../common/Components/MoreInfo";

// import images
import thumbUp from "@/common/images/thumb-up.png";

// import react icons
import { BsStarFill } from "react-icons/bs";
import { FaExclamation } from "react-icons/fa";

interface GridProps {
  product: ProductObject;
  clicked: boolean;
  setClicked: (value: boolean) => void;
}

export default function Grid({ product, clicked, setClicked }: GridProps) {
  const [open, setOpen] = useState(false);

  const { query, push, pathname } = useRouter();

  const handleBookNow = () => {
    setClicked(true);

    push(
      `/booking?${new URLSearchParams({
        ...query,
        product: product?.sku.toString(),
      })}`
    );
  };

  const rating = parseFloat(product.average_rating);

  return (
    <div className="single-product flex flex-col justify-between shadow-[0_3px_6px_#0000007A] bg-white rounded-[12px] py-3 relative mb-5">
      <div className="image-thumb w-full h-[120px] px-3">
        <Image
          src={product.image}
          alt={product.name}
          width={200}
          height={120}
          className="w-full h-full rounded-xl"
        />
      </div>
      <div className="head px-3 mt-2">
        <div className="title text-center mb-2">
          <h2 className="product-name text-base text-primary font-semibold">
            {product.name}
          </h2>
        </div>
        <div className="type-label bg-secondary py-1 rounded-lg text-center">
          <h3 className="text-white text-[14px] font-bold">{product.type}</h3>
        </div>
      </div>
      {product?.features ? (
        <ul className="features px-3 mt-2">{parse(product.features)}</ul>
      ) : null}
      {product.offer ? (
        <div className="recommend flex items-center justify-around bg-primary w-4/5 mx-auto rounded-[3px] py-3 mt-2">
          <p className="text-base text-white capitalize font-light">
            {product.offer}
          </p>
          <Image src={thumbUp} alt="thumb up" className="w-[20px]" />
        </div>
      ) : null}
      {product.average_rating ? (
        <div className="rating-container flex items-center justify-between px-3 mt-3">
          <div className="rate flex items-center">
            <p className="text-base text-secondary mr-2">Rating</p>
            <p className="text-secondary text-base">{`${parseFloat(
              product.average_rating
            ).toFixed(1)} / 5.0`}</p>
          </div>
          <div className="stars flex items-center justify-between">
            {[...Array(5)].map((_, index) => {
              return (
                <BsStarFill
                  key={index}
                  className={
                    Math.floor(rating) > index
                      ? "text-[18px] text-secondary mr-[3px]"
                      : "text-[18px] text-darkGray mr-[3px]"
                  }
                />
              );
            })}
          </div>
        </div>
      ) : null}
      {product.discount ? (
        <div className="discount-label bg-secondary p-2 w-[90%] mx-auto text-center my-2">
          <p className="text-[12px] text-white font-medium">
            Quote was £ {product.price_before_discount}, Saved £{" "}
            {product.discount} on this Parking
          </p>
        </div>
      ) : null}
      <div className="more-info-container flex justify-center my-2">
        <button
          className="flex items-center text-base capitalize text-primary font-semibold"
          onClick={() => setOpen(true)}
        >
          <FaExclamation className="text-[18px] text-secondary" />
          more info
        </button>
        <MoreInfo
          product={product}
          setClicked={setClicked}
          open={open}
          setOpen={setOpen}
        />
      </div>
      <div className="price-and-booking w-full flex items-center justify-between border-t-4 border-primary px-3 py-4">
        <h2 className="price text-[25px] font-bold">£ {product.price}</h2>
        <div className="btn-container">
          <button
            className="text-base text-white font-semibold bg-secondary py-[9px] px-5 capitalize rounded-[25px] shadow-[0_3px_3px_#0000007A]"
            onClick={handleBookNow}
          >
            book now
          </button>
        </div>
      </div>
    </div>
  );
}
