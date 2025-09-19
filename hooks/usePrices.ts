import {ProductObject} from '../common/@types/product';

const usePrices = (
  product: ProductObject,
  cancellation: boolean,
  sms: boolean,
) => {
  let total = parseFloat(product.price) + 1.95;
  if (cancellation) {
    total += 2;
  }
  if (sms) {
    total += 0.5;
  }
  const discount =
    parseFloat(product.price_before_discount) - parseFloat(product.price);
  return {
    total: total.toFixed(2),
    discount: discount.toFixed(2),
  } as const;
};

export default usePrices;
