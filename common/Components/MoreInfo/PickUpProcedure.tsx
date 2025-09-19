import React from "react";
import parse from "html-react-parser";
import { ProductObject } from "../../@types/product";

interface PickUpProcedureProps {
  product: ProductObject;
}

function PickUpProcedure({ product }: PickUpProcedureProps) {
  return (
    <>
      {product?.return_procedure ? (
        <div className="pick-up-container">
          {parse(product.return_procedure)}
        </div>
      ) : null}
    </>
  );
}

export default PickUpProcedure;
