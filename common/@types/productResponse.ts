import {ProductObject} from './product';

export type ProductResponse = {
  data: ProductObject;
  success: boolean;
  message: string;
};
