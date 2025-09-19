import React from "react";
import parse from "html-react-parser";
import { ProductObject } from "../../@types/product";

interface OverviewProps {
  product: ProductObject;
}

function Overview({ product }: OverviewProps) {
  return (
    <>
      {product?.details ? (
        <div className="overview-container">{parse(product.details)}</div>
      ) : null}
    </>
  );
}

export default Overview;
