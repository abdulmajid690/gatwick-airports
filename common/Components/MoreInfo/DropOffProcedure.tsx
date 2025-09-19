import React from "react";
import parse from "html-react-parser";
import { ProductObject } from "../../@types/product";

interface DropOffProcedureProps {
  product: ProductObject;
}

function DropOffProcedure({ product }: DropOffProcedureProps) {
  return (
    <>
      {product?.drop_procedure ? (
        <div className="drop-off-procedure">
          {parse(product.drop_procedure)}
        </div>
      ) : null}
    </>
  );
}

export default DropOffProcedure;
