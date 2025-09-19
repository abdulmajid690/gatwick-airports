import React from "react";
import UpdateSearchForm from "./UpdateSearchForm";
import { AirportsObject } from "../../@types/airport";

interface ChangeProps {
  airports: AirportsObject[];
  open?: boolean;
  setOpen?: (value: boolean) => void;
  refer: string;
}

const Change = ({ airports, open, setOpen, refer }: ChangeProps) => {
  return (
    <div className={`edit-container relative z-[1]`}>
      <UpdateSearchForm
        open={open}
        setOpen={setOpen}
        airports={airports}
        refer={refer}
      />
    </div>
  );
};

export default Change;
