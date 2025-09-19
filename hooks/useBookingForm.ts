import {useState} from 'react';

export type BookingFrom = {
  title: string;
  first_name: string;
  last_name: string;
  email: string;
  contact_no: string;
  no_of_peoples: number;
  address: string;
  postcode: string;
  departure_terminal: string;
  departure_flight_no: string;
  arrival_terminal: string;
  arrival_flight_no: string;
};

const initialFrom: BookingFrom = {
  title: 'Mr',
  first_name: '',
  last_name: '',
  email: '',
  contact_no: '',
  no_of_peoples: 1,
  address: '',
  postcode: '',
  departure_terminal: '',
  departure_flight_no: '',
  arrival_terminal: '',
  arrival_flight_no: '',
};

const useBookingForm = (state = initialFrom) => {
  const [form, setForm] = useState(state);
  const setFromField = (label: string, value: string) => {
    setForm({
      ...form,
      [label]: value,
    });
  };

  return [form, setFromField, setForm] as const;
};

export default useBookingForm;
