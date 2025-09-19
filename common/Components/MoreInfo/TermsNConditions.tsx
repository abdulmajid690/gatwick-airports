import React from "react";
import parse from "html-react-parser";
import { ProductObject } from "../../@types/product";

interface TermsNConditionsProps {
  product: ProductObject;
}

function TermsNConditions({ product }: TermsNConditionsProps) {
  return (
    <div className="terms-and-condition">Details will be provided on request.</div>
  );
}

export default TermsNConditions;
