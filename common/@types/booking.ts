import {Customer} from './customer';
import {VehicleObject} from './vehicle';
import {Company} from './company';
import {Payment} from './payment';

export type BookingObject = {
  customer: Customer;
  vehicle: VehicleObject;
  company: Company;
  payment: Payment;
  id: number;
  image_thumb: string;
  reference_no: string;
  departure_date: string;
  departure_time: string;
  arrival_date: string;
  arrival_time: string;
  departure_terminal: string;
  arrival_terminal: string;
  arrival_flight_no: string;
  booking_details: any;
};
