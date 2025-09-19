import React, { useState, useEffect } from "react";
import Companies from "./Companies";
import { AirportsObject } from "../../../common/@types/airport";
import fetchProducts from "../../../common/libs/fetchProducts";
import { useRouter } from "next/router";
import Loader from "@/common/Components/Loader/Loader";
import Change from "@/common/Components/Change/Change";
import ErrorPage from "@/common/Components/ErrorPage/ErrorPage";
import Image from "next/image";
import homeGif from "../../../common/images/home-page.gif";
import bookNow from "../../../common/images/book-now.gif";
interface CompanyProps {
  airports: AirportsObject[];
  refer: string;
}

export default function CompaniesContainer({ airports, refer }: CompanyProps) {
  const { query } = useRouter();
  const [open, setOpen] = useState(false);
  const [state, setState] = useState("");
  const [error, setError] = useState("");
  const [products, setProducts] = useState([]);
  const [count, setCount] = useState(0);
  const [clicked, setClicked] = useState(false);
  const [isModal, setIsModal] = useState(false);

  useEffect(() => {
    (async () => {
      if (query?.departure) {
        setState("loading");
        setError("");

        const response = await fetchProducts(query);

        let newArray: any = [];
        if (!response.data) {
          setError(response.message);
          setState("error");
          newArray = [];
        } else {
          let filtered = response?.data
            ?.filter((product: any) => product.offer === "recommended")

            .sort(
              (a: any, b: any) => parseFloat(a.price) - parseFloat(b.price)
            );
          newArray = [...filtered];
          let specialOffer = response?.data
            ?.filter((product: any) => product.offer === "special-offer")
            .sort(
              (a: any, b: any) => parseFloat(a.price) - parseFloat(b.price)
            );

          newArray.push(...specialOffer);

          let otherOffer = response?.data
            ?.filter(
              (product: any) =>
                product.offer !== "recommended" &&
                product.offer !== "special-offer" &&
                product.offer?.length
            )
            .sort(
              (a: any, b: any) => parseFloat(a.price) - parseFloat(b.price)
            );

          newArray.push(...otherOffer);

          let nonFiltered = response?.data
            ?.filter((product: any) => product.offer === null)
            .sort(
              (a: any, b: any) => parseFloat(a.price) - parseFloat(b.price)
            );
          newArray.push(...nonFiltered);
        }
        setProducts(newArray);
        setCount(response?.data?.length);
        setState("success");
      }
    })();
  }, [query]);

  useEffect(() => {
    if (state === "loading") {
      setIsModal(true);
    }
    if (state !== "loading") {
      setIsModal(false);
    }
  });

  return (
    <>
      {isModal ? (
        <div className="search-loader flex items-center justify-center py-10 absolute w-full h-full z-[3] top-0">
          <Image
            src={homeGif}
            alt="search page gif"
            className="sm:w-[40%] w-[80%]"
          />
        </div>
      ) : null}
      {clicked ? (
        <div className="search-loader flex items-center justify-center py-10 absolute w-full h-full z-[3] top-0">
          <Image
            src={bookNow}
            alt="search page gif"
            className="sm:w-[40%] w-[80%]"
          />
        </div>
      ) : null}

      <div className="companies-container max-w-[1280px] mx-auto md:px-10 px-5 py-10 relative z-[-1]">
        <Change airports={airports} refer={refer} />
        {products.length > 0 && (
          <Companies
            products={products}
            clicked={clicked}
            setClicked={setClicked}
          />
        )}
        {error?.length > 0 && products?.length === 0 && (
          <ErrorPage message={error} description="check again" />
        )}
      </div>
    </>
  );
}
