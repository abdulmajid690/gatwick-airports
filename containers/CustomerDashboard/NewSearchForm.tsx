import React, { useState, useEffect, useRef } from "react";
import Select from "react-select";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import moment from "moment";
import initializeDepartureDate from "../../common/libs/initializeDepartureDate";
import initializeArrivalDate from "../../common/libs/initializeArrivalDate";
import times from "../../common/Components/SearchForm/times";
import { useRouter } from "next/router";
// import {NewSearchFormContainer} from './NewSearchForm.style';
import { AirportObject } from "../../common/Components/SelectAirport/airports";

interface NewSearchFormProps {
  airports: AirportObject[];
}

const NewSearchForm = ({ airports }: NewSearchFormProps) => {
  const { push, query, pathname } = useRouter();
  const [state, setState] = useState("");
  const [validation, setValidation] = useState("");
  const [airport, setAirport] = useState(query.airport?.toString() || "");
  const [departure, setDeparture] = useState(
    initializeDepartureDate(query.departure?.toString() || "")
  );
  const [arrival, setArrival] = useState(
    initializeArrivalDate(query.arrival?.toString() || "")
  );
  const [promocode, setPromoCode] = useState(
    query?.promocode?.toString() || ""
  );

  const setDepartureDate = (date: Date) => {
    let depTime = moment(date).format("HH:mm");
    let arrivalTime = moment(arrival).format("HH:mm");

    let depDate = moment(date).format("yyyy-MM-DD");
    let arrivalDate = moment(date).add(7, "days").format("yyyy-MM-DD");

    setDeparture(moment(`${depDate} ${depTime}`).format("yyyy-MM-DD HH:mm"));
    setArrival(
      moment(`${arrivalDate} ${arrivalTime}`).format("yyyy-MM-DD HH:mm")
    );
  };

  const setArrivalDate = (date: Date) => {
    setArrival(moment(date).format("yyyy-MM-DD HH:mm"));
  };

  const dropRef = useRef<HTMLInputElement>(null);
  const pickerRef = useRef<HTMLInputElement>(null);

  const setTime = (time: string, mode: string) => {
    const [h, m] = time.split(":").map((i) => parseInt(i, 10));
    if (mode === "arrival") {
      setArrival(
        moment(arrival)
          .set("hours", h)
          .set("minutes", m)
          .format("yyyy-MM-DD HH:mm")
      );
    } else {
      setDeparture(
        moment(departure)
          .set("hours", h)
          .set("minutes", m)
          .format("yyyy-MM-DD HH:mm")
      );
    }
  };

  let airportsUpdate: AirportObject[] = [];

  //@ts-ignore
  if (airports?.length) {
    //@ts-ignore
    airports?.map((airport: any) =>
      airportsUpdate.push({
        label: airport?.name,
        value: airport?.code,
        terminal: airport.terminal,
      })
    );
  }

  const findIndex = airportsUpdate.findIndex((a) => a.value === airport);

  const handleSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault();
    setValidation("");

    if (airport.length === 0) {
      setValidation("Please select airport to continue");
      setState("error");
      return;
    }

    const params = new URLSearchParams({
      departure: departure,
      arrival: arrival,
      promocode: promocode,
      airport,
      product: query.product?.toString() || "",
    });

    setState("loading");

    push(`/search?${params}`);

    if (pathname === "/search") {
      setState("");
    }
  };

  useEffect(() => {
    if (pickerRef.current !== null) {
      //@ts-ignore
      pickerRef.current.input.readOnly = true;
    }

    if (dropRef.current !== null) {
      //@ts-ignore
      dropRef.current.input.readOnly = true;
    }
  }, [pickerRef, dropRef]);

  useEffect(() => {
    if (airport.length) {
      setValidation("");
    }
  }, [airport]);

  return (
    <div onSubmit={handleSubmit}>
      <div className="wrapper-search-form bg-slate-200 p-4 rounded-md md:mb-6 mb-9">
        <div className="title">
          <h3 className="text-primary text-xl">New booking</h3>
          <div className="flex items-center my-4 rounded">
            <div className="w-1/5 h-[4px] bg-secondary rounded-lg"></div>
            <div className="w-full h-[2px] bg-slate-300"></div>
          </div>
        </div>
        <form action="" className="search-form-control">
          <div className="airport-select">
            <label className="text-primary">Traveling From *</label>
            <Select
              instanceId="select-airport"
              placeholder="Select Airport"
              options={airportsUpdate}
              value={airportsUpdate[findIndex]}
              onChange={(value) => value && setAirport(value.value)}
              className={`border border-[#bbb] rounded text-base !shadow-none ${
                validation.length ? "select-error" : ""
              }`}
            />
            {validation.length ? <p className="error">{validation}</p> : null}
          </div>
          <div className="drop-off-field grid small:grid-cols-2 grid-col-1 gap-2 mb-2">
            <div className="date-field flex flex-col leading-9">
              <label className="text-primary">Drop-off Date *</label>
              <DatePicker
                dateFormat="dd MMMM yyyy"
                selected={moment(departure).toDate()}
                minDate={moment().toDate()}
                onChange={setDepartureDate}
                className="border border-[#bbb] rounded px-4 py-2 text-base !shadow-none"
                // @ts-ignore
                ref={dropRef}
              />
            </div>
            <div className=" relative flex flex-col w-full items-start justify-end ">
              <label className=" text-primary  h-9 flex justify-center items-center ">
                Drop-off time *
              </label>
              <div className="rounded-md bg-white w-full">
                <select
                  value={moment(departure).format("HH:mm")}
                  onChange={(e) => setTime(e.target.value, "departure")}
                  className="w-full h-[44px] py-[5px] px-[10px] bg-transparent text-[13px] text-[#808080] font-medium relative z-[1] border border-[#bbb] rounded"
                >
                  {times?.map((time, index) => {
                    return <option key={index}>{time}</option>;
                  })}
                </select>
              </div>
            </div>
          </div>
          <div className="pick-up-field grid small:grid-cols-2 grid-col-1 gap-2 mb-2">
            <div className="date-field flex flex-col leading-9">
              <label className="text-primary">Pick-up Date *</label>
              <DatePicker
                dateFormat="dd MMMM yyyy"
                selected={moment(arrival).toDate()}
                minDate={moment(departure).toDate()}
                className="border border-[#bbb] rounded px-4 py-2 text-base !shadow-none"
                onChange={setArrivalDate}
                // @ts-ignore
                ref={pickerRef}
              />
            </div>
            <div className="relative flex flex-col w-full items-start justify-end ">
              <label className="text-primary h-9 flex justify-center items-center ">
                Pick-up time *
              </label>
              <div className="rounded-md bg-white  w-full">
                <select
                  value={moment(arrival).format("HH:mm")}
                  onChange={(e) => setTime(e.target.value, "arrival")}
                  className="w-full h-[44px] py-[5px] px-[10px] bg-transparent text-[13px] text-[#808080] font-medium relative z-[1] border border-[#bbb] rounded"
                >
                  {times?.map((time, index) => {
                    return <option key={index}>{time}</option>;
                  })}
                </select>
              </div>
            </div>
          </div>
          <div className="promo-code-field flex flex-col leading-9">
            <label className="text-primary">Promo Code *</label>
            <input
              type="text"
              placeholder="promo code"
              value={promocode}
              onChange={(e) => setPromoCode(e.target.value)}
              className="border border-[#bbb] rounded px-4 py-2 text-base !shadow-none"
            />
          </div>
          <div className="btn-container">
            <button
              type="submit"
              className="px-4 py-2 text-white bg-primary rounded-md my-4"
            >
              Search parking
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewSearchForm;
