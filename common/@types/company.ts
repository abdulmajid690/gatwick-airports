// import {Airport} from './airport';
import {CompanyType} from './companyType';

export type Company = {
  id: number;
  name: string;
  airport: any;
  type: CompanyType;
  image: string;
};
