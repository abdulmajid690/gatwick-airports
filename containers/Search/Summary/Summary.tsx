import React from "react";
import { useRouter } from "next/router";
import moment from "moment";
import { AirportsObject } from "../../../common/@types/airport";
import Change from "../../../common/Components/Change/Change";

interface SummaryProps {
  airports: AirportsObject[];
  open: boolean;
  setOpen: (value: boolean) => void;
  refer: string;
}

const Summary = ({ airports, open, setOpen, refer }: SummaryProps) => {
  const { query } = useRouter();

  const handleOpen = () => {
    setOpen(!open);
  };

  let airportsUpdate: AirportsObject[] = [];

  if (airports?.length) {
    airports?.map((a: any) =>
      airportsUpdate.push({
        label: a?.name,
        value: a?.code,
        terminal: a.terminal,
      })
    );
  }

  const findIndex = airportsUpdate.findIndex((a) => a.value === query?.airport);

  return (
    <div
      className={`summary-container ${
        open
          ? "1200:h-[310px] small:h-[605px] h-[640px]"
          : "small:h-[90px] h-[150px]"
      } overflow-hidden`}
    >
      <div className="searching-details w-[98%] mx-auto bg-primary flex 1200:flex-nowrap flex-wrap items-center justify-center shadow-[0_0_10px_#00000052] rounded-md p-5">
        <p className="md:text-base text-sm text-white mr-1">
          you have searched :
        </p>
        <p className="md:text-base text-sm text-[#2e2e2e] sm:text-left text-center">
          {airportsUpdate[findIndex].label} Airport from:{" "}
          {moment(query?.departure).format("DD-MM-yyyy")} -{" "}
          {moment(query?.departure).format("HH:mm")} to:{" "}
          {moment(query?.arrival).format("DD-MM-yyyy")} -{" "}
          {moment(query?.arrival).format("HH:mm")}
        </p>
        <div className="btn-container flex items-center justify-center">
          <button
            onClick={handleOpen}
            className="edit-btn md:text-base text-sm text-[#2e2e2e] font-semibold bg-[#FFF200] py-2 px-3 capitalize ml-3 rounded small:mt-0 mt-3"
          >
            modify search
          </button>
        </div>
      </div>
      <Change open={open} airports={airports} refer={refer} />
    </div>
  );
};

export default Summary;
