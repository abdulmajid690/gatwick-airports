export type Payment = {
  type: string;
  transaction_id: string;
  amount: string;
  admin_charges: string;
  discount: string;
  sms_charges: string;
  cancellation_charges: string;
};
