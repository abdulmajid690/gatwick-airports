import {ProductObject} from './product';

export type ProductsResponse = {
  data: ProductObject[];
  success: boolean;
  message: string;
};
