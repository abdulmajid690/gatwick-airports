import {ProductObject} from '../@types/product';

// interface TotalProps {
//   product: ProductObject;
//   price: number;
//   cancellation: boolean;
//   sms: boolean;
// }

const calculateTotalPrice = (
  product: ProductObject,
  price: number,
  cancellation: boolean,
  sms: boolean,
) => {
  //@ts-ignore
  let total = price + parseFloat(product.admin_charges);
  if (cancellation) {
    total += parseFloat(product.cancellation_charges);
  }
  if (sms) {
    total += parseFloat(product.sms_charges);
  }
  return total;
};

export default calculateTotalPrice;
