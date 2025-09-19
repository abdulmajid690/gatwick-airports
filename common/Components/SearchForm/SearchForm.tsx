import React, { useState, useEffect, useRef } from "react";
import Select from "react-select";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import times from "../../libs/time";
import initializeDepartureDate from "../../libs/initializeDepartureDate";
import initializeArrivalDate from "../../libs/initializeArrivalDate";
import moment from "moment";
import { AirportsObject } from "../../@types/airport";
import { useRouter } from "next/router";
import { ColorRing } from "react-loader-spinner";

interface SearchFormProps {
  airports?: AirportsObject[];
  refer?: string;
  open?: boolean;
  defaultAirport: string;
}

export default function SearchForm({
  airports,
  refer,
  open,
  defaultAirport,
}: SearchFormProps) {
  const { query, pathname, push } = useRouter();
  const [state, setState] = useState("");
  const [validation, setValidation] = useState("");
  const [promocode, setPromoCode] = useState(query.promocode?.toString() || "");
  const [airport, setAirport] = useState(
    query.airport?.toString() || defaultAirport || ""
  );
  const [departure, setDeparture] = useState(
    initializeDepartureDate(query.departure?.toString() || "")
  );
  const [arrival, setArrival] = useState(
    initializeArrivalDate(query.arrival?.toString() || "")
  );
  const dropRef = useRef(null);
  const pickerRef = useRef(null);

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

  let airportsUpdate: AirportsObject[] = [];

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

  const setTime = (time: string, mode: string) => {
    const [h, m] = time.split(":").map((v) => parseInt(v, 10));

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
      product: (query.product || "").toString(),
    });

    setState("loading");

    push(`${refer}?${params}`);

    if (pathname === refer) {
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

    if (airport.length) {
      setValidation("");
    }
  }, [pickerRef, dropRef, airport]);

  return (
    <div className="search-form-container border-[2px] border-white bg-[#c8cdcf] rounded-md flex-1 sm:py-[30px] py-[20px] sm:px-[30px] px-[15px] sm:mt-0 mt-20">
      <div className="form-title flex items-center justify-center mb-5">
        <h2 className="sm:text-3xl text-[22px] text-primary font-semibold">
          Search Airport Parking
        </h2>
      </div>
      <form className="form-control" onSubmit={handleSubmit}>
        <div className="select-field mb-3">
          <label className="text-[14px] text-[#000] font-bold">
            Traveling From
          </label>
          <Select
            instanceId="select-airport"
            placeholder="Select Airport"
            options={airportsUpdate}
            value={airportsUpdate[findIndex]}
            onChange={(value) => value && setAirport(value.value)}
            //@ts-ignore
            className={
              validation.length
                ? "border-[1px] border-[#FF0909] rounded h-[41px]"
                : "h-[44px]"
            }
          />
          {validation.length ? (
            <p className="text-[#FF0909] text-[14px] ">
              Please select airport to continue
            </p>
          ) : null}
        </div>
        <div className="drop-off-date flex flex-col mb-3">
          <label className="text-[14px] text-[#000] font-bold">
            Drop-off date
          </label>
          <div className="field-wrapper grid sm:grid-cols-2 grid-cols-1 gap-[20px] mt-[5px]">
            <div className="date-field">
              <DatePicker
                dateFormat="dd MMMM yyyy"
                selected={moment(departure).toDate()}
                minDate={moment().toDate()}
                onChange={setDepartureDate}
                ref={dropRef}
              />
            </div>
            <div className="time-field relative">
              <label className="text-[14px] text-[#000] font-bold sm:hidden flex mb-[5px]">
                Drop-off time
              </label>
              <div className="rounded-md bg-white">
                <select
                  value={moment(departure).format("HH:mm")}
                  onChange={(e) => setTime(e.target.value, "departure")}
                  className="w-full h-[44px] py-[5px] px-[10px] bg-transparent shadow-[0_0_6px_#0000004f] rounded-md text-[13px] text-[#808080] font-medium relative z-[1]"
                >
                  {times?.map((time, index) => {
                    return <option key={index}>{time}</option>;
                  })}
                </select>
              </div>
            </div>
          </div>
        </div>
        <div className="pick-up-date mb-3 flex flex-col">
          <label className="text-[14px] text-[#000] font-bold">
            Pick-up date
          </label>
          <div className="field-wrapper grid sm:grid-cols-2 grid-cols-1 gap-[20px] mt-[5px]">
            <div className="date-field">
              <DatePicker
                dateFormat="dd MMMM yyyy"
                selected={moment(arrival).toDate()}
                minDate={moment(departure).toDate()}
                onChange={setArrivalDate}
                ref={pickerRef} 
              />
            </div>
            <div className="time-field relative rounded-md ">
              <label className="text-[14px] text-[#000] font-bold sm:hidden flex mb-[5px]">
                Pick-up time
              </label>
              <div className="rounded-md bg-white">
                <select
                  value={moment(arrival).format("HH:mm")}
                  onChange={(e) => setTime(e.target.value, "arrival")}
                  className="w-full h-[44px] py-[5px] px-[10px] bg-transparent shadow-[0_0_6px_#0000004f] rounded-md text-[13px] text-[#808080] font-medium relative z-[1]"
                >
                  {times?.map((time, index) => {
                    return <option key={index}>{time}</option>;
                  })}
                </select>
              </div>
            </div>
          </div>
        </div>
        <div className="promo-code flex flex-col">
          <label className="text-[14px] text-[#000] font-bold">
            Promo code
          </label>
          <input
            type="text"
            placeholder="promo code"
            value={promocode}
            className="w-full h-[44px] py-[5px] px-[10px] shadow-[0_0_6px_#0000004f] rounded-md text-[13px] text-[#808080] font-medium mt-[5px]"
            onChange={(e) => setPromoCode(e.target.value)}
          />
        </div>
        <div className="btn-container flex justify-center pt-5">
          <button
            type="submit"
            className={`text-[16px] text-white font-medium ${
              state === "loading" ? "p-0" : "p-[10px]"
            } w-[200px] capitalize shadow-[0_0_6px_#0000004f] bg-secondary rounded-md flex items-center justify-center`}
          >
            {state === "loading" ? (
              <ColorRing
                visible={true}
                height="45"
                width="45"
                ariaLabel="vortex-loading"
                wrapperStyle={{}}
                wrapperClass="vortex-wrapper"
                colors={["#fff", "#fff", "#fff", "#fff", "#fff"]}
              />
            ) : (
              <span>find parking</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
