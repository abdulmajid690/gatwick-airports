import React from "react";
import Grid from "./Grid";
import { ProductObject } from "../../../common/@types/product";

interface CompaniesProps {
  products: ProductObject[];
  clicked: boolean;
  setClicked: (value: boolean) => void;
}

export default function Companies({
  products,
  clicked,
  setClicked,
}: CompaniesProps) {
  return (
    <div className="companies grid lg:grid-cols-4 md:grid-cols-3 small:grid-cols-2 gap-x-[20px] bg-[url(/world-map.png)] bg-cover bg-top mt-10">
      {products?.map((product, index) => {
        return (
          <Grid
            key={index}
            product={product}
            clicked={clicked}
            setClicked={setClicked}
          />
        );
      })}
    </div>
  );
}
