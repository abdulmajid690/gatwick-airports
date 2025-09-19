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

interface UpdateSearchForm_Props {
  airports: AirportsObject[];
  refer: string;
  open?: boolean;
  setOpen?: (value: boolean) => void;
}

const UpdateSearchForm = ({
  airports,
  refer,
  open,
  setOpen,
}: UpdateSearchForm_Props) => {
  const { query, pathname, push } = useRouter();
  const [state, setState] = useState("");
  const [validation, setValidation] = useState("");
  const [promocode, setPromoCode] = useState(query.promocode?.toString() || "");
  const [airport, setAirport] = useState(query.airport?.toString() || "");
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
    if (setOpen) {
      setOpen(false);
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
    <div className="search-form-container rounded-[16px] bg-primary py-5 xs:px-5 px-3">
      <form
        className="form-control flex flex-col items-center"
        onSubmit={handleSubmit}
      >
        <div className="fields-wrapper flex 1200:flex-row flex-col items-center w-full">
          <div className="select-field 1200:w-auto w-full flex-1 1200:mr-5 mr-0 1200:mb-0 xs:mb-5 mb-3">
            <label className="xs:text-[14px] text-[10px] text-white font-bold">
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
                  ? "border-[1px] border-[#FF0909] rounded"
                  : null
              }
            />
          </div>
          <div className="drop-off-date flex flex-col flex-[2_1_0%] 1200:w-auto w-full 1200:mr-5 mr-0 1200:mb-0 xs:mb-5 mb-3">
            <label className="xs:text-[14px] text-[10px] text-white font-bold flex items-center">
              <span className="blue-box xs:w-[15px] w-[10px] xs:h-[15px] h-[10px] border-[3px] border-secondary rounded-sm xs:mr-2 mr-1"></span>
              Drop off date and time
            </label>
            <div className="field-wrapper flex items-center mt-[5px]">
              <div className="date-field flex items-center flex-[1.7_1_0%] xs:mr-5 mr-3 shadow-[0_0_6px_#0000004f] rounded-lg">
                <DatePicker
                  dateFormat="dd MMMM yyyy"
                  selected={moment(departure).toDate()}
                  minDate={moment().toDate()}
                  onChange={setDepartureDate}
                  ref={dropRef}
                />
                <div className="blue-box bg-secondary w-[50px] h-[44px] rounded-r-lg flex items-center justify-center">
                  <span className="white-box w-[15px] h-[15px] border-[3px] border-white rounded-sm"></span>
                </div>
              </div>
              <div className="time-field relative flex items-center flex-1 shadow-[0_0_6px_#0000004f] rounded-lg">
                <div className="w-full bg-white rounded-l-lg">
                  <select
                    value={moment(departure).format("HH:mm")}
                    onChange={(e) => setTime(e.target.value, "departure")}
                    className="w-full h-[44px] py-[5px] px-[10px] xs:text-[13px] text-[10px] text-[#808080] font-medium bg-transparent rounded-l-lg relative z-[1]"
                  >
                    {times?.map((time, index) => {
                      return <option key={index}>{time}</option>;
                    })}
                  </select>
                </div>
                <div className="blue-box bg-secondary w-[60px] h-[44px] rounded-r-lg flex items-center justify-center">
                  <span className="white-box w-[15px] h-[15px] border-[3px] border-white rounded-sm"></span>
                </div>
              </div>
            </div>
          </div>
          <div className="pick-up-date flex flex-col flex-[2_1_0%] 1200:w-auto w-full 1200:mr-5 mr-0 1200:mb-0 xs:mb-5 mb-3">
            <label className="xs:text-[14px] text-[10px] text-white font-bold flex items-center">
              <span className="blue-box xs:w-[15px] w-[10px] xs:h-[15px] h-[10px] border-[3px] border-secondary rounded-sm xs:mr-2 mr-1"></span>
              Pick up date and time
            </label>
            <div className="field-wrapper flex items-center mt-[5px]">
              <div className="date-field flex items-center flex-[1.7_1_0%] xs:mr-5 mr-3 shadow-[0_0_6px_#0000004f] rounded-lg">
                <DatePicker
                  dateFormat="dd MMMM yyyy"
                  selected={moment(arrival).toDate()}
                  minDate={moment(departure).toDate()}
                  onChange={setArrivalDate}
                  ref={pickerRef}
                />
                <div className="blue-box bg-secondary w-[50px] h-[44px] rounded-r-lg flex items-center justify-center">
                  <span className="white-box w-[15px] h-[15px] border-[3px] border-white rounded-sm"></span>
                </div>
              </div>
              <div className="time-field relative flex items-center flex-1 shadow-[0_0_6px_#0000004f] rounded-lg">
                <div className="w-full bg-white rounded-l-lg">
                  <select
                    value={moment(arrival).format("HH:mm")}
                    onChange={(e) => setTime(e.target.value, "arrival")}
                    className="w-full h-[44px] py-[5px] px-[10px] xs:text-[13px] text-[10px] text-[#808080] font-medium bg-transparent rounded-l-lg relative z-[1]"
                  >
                    {times?.map((time, index) => {
                      return <option key={index}>{time}</option>;
                    })}
                  </select>
                </div>
                <div className="blue-box bg-secondary w-[60px] h-[44px] rounded-r-lg flex items-center justify-center">
                  <span className="white-box w-[15px] h-[15px] border-[3px] border-white rounded-sm"></span>
                </div>
              </div>
            </div>
          </div>
          <div className="promo-code flex flex-col 1200:w-auto w-full flex-1 1200:mr-5 mr-0 1200:mb-0 xs:mb-5 mb-3">
            <label className="xs:text-[14px] text-[10px] text-white font-bold flex items-center">
              <span className="blue-box xs:w-[15px] w-[10px] xs:h-[15px] h-[10px] border-[3px] border-secondary rounded-sm xs:mr-2 mr-1"></span>
              Promo code
            </label>
            <input
              type="text"
              placeholder="promo code"
              value={promocode}
              className="w-full h-[44px] py-[5px] px-[10px] shadow-[0_0_6px_#0000004f] rounded-[8px] xs:text-[13px] text-[10px] text-[#808080] font-medium mt-[5px]"
              onChange={(e) => setPromoCode(e.target.value)}
            />
          </div>
        </div>
        <div className="btn-container flex justify-center pt-5">
          <button
            type="submit"
            className="sm:w-[200px] w-[150px] small:text-[18px] xs:text-[16px] text-[14px] text-white font-semibold p-[6px] capitalize bg-secondary rounded-[5px]"
          >
            Update
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateSearchForm;
