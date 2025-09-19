import React, { useState } from "react";
import { BookingFrom } from "../../../hooks/useBookingForm";
import { AirportsObject } from "../../../common/@types/airport";

//react pretty checkbox
import { Radio } from "pretty-checkbox-react";
interface TravelDetailProps {
  form: BookingFrom;
  setFormField: (label: string, value: string) => void;
  terminal: AirportsObject[];
}

const TravelDetail = ({ form, setFormField, terminal }: TravelDetailProps) => {
  const [disabled, setDisabled] = useState(false);

  return (
    <div className="travel-detail-container">
      <div className="header-wrapper my-5">
        <div className="title">
          <h2 className="sm:text-3xl text-[20px] text-[#2E2E2E] font-bold">
            Flight Details
          </h2>
        </div>
        <div className="toggle flex items-center mt-3">
          <h4 className="sm:text-base text-sm text-primary mr-5">
            Do you have Terminal and flight details?
          </h4>
          <Radio
            className="flex items-center text-primary mr-2"
            checked={disabled}
            onChange={() => setDisabled(true)}
          >
            Yes
          </Radio>
          <Radio
            className="flex items-center text-primary"
            checked={!disabled}
            onChange={() => setDisabled(false)}
          >
            No
          </Radio>
        </div>
      </div>
      {disabled ? (
        <div className="input-group grid sm:grid-cols-2 grid-cols-1 gap-x-[25px]">
          <div className="select-field flex flex-col mb-3">
            <label className="sm:text-base text-sm text-[#2E2E2E] font-medium mb-[5px]">
              Departure Terminal
            </label>
            <select
              value={form.departure_terminal}
              onChange={(e) =>
                setFormField("departure_terminal", e.target.value)
              }
              className="sm:text-base text-sm text-darkGray border-[1px] border-[#70707069] rounded h-[40px] px-[10px]"
            >
              <option className="sm:text-base text-sm capitalize" value="">
                Select Terminal
              </option>
              {terminal?.map((t: any) => {
                return (
                  <option
                    className="sm:text-base text-sm capitalize"
                    key={t.id}
                    value={t.name}
                  >
                    {t.name}
                  </option>
                );
              })}
            </select>
          </div>
          <div className="input-field flex flex-col mb-3">
            <label className="sm:text-base text-sm text-[#2E2E2E] font-medium mb-[5px]">
              Departure Flight No.
            </label>
            <input
              type="text"
              value={form.departure_flight_no}
              onChange={(e) =>
                setFormField("departure_flight_no", e.target.value)
              }
              className="sm:text-base text-sm text-darkGray border-[1px] border-[#70707069] rounded h-[40px] px-[10px]"
            />
          </div>
          <div className="select-field flex flex-col mb-3">
            <label className="sm:text-base text-sm text-[#2E2E2E] font-medium mb-[5px]">
              Arrival Terminal
            </label>
            <select
              value={form.arrival_terminal}
              onChange={(e) => setFormField("arrival_terminal", e.target.value)}
              className="sm:text-base text-sm text-darkGray border-[1px] border-[#70707069] rounded h-[40px] px-[10px]"
            >
              <option className="sm:text-base text-sm capitalize" value="">
                Select Terminal
              </option>
              {terminal?.map((t: any) => {
                return (
                  <option
                    className="sm:text-base text-sm capitalize"
                    key={t.id}
                    value={t.name}
                  >
                    {t.name}
                  </option>
                );
              })}
            </select>
          </div>
          <div className="input-field flex flex-col mb-3">
            <label className="sm:text-base text-sm text-[#2E2E2E] font-medium mb-[5px]">
              Arrival Flight No.
            </label>
            <input
              type="text"
              value={form.arrival_flight_no}
              onChange={(e) =>
                setFormField("arrival_flight_no", e.target.value)
              }
              className="sm:text-base text-sm text-darkGray border-[1px] border-[#70707069] rounded h-[40px] px-[10px]"
            />
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default TravelDetail;
