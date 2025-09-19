import React, {useState} from 'react';
import Select, {SingleValue} from 'react-select';
import {SelectAirport_I} from './SelectAirport.styles';
import {AirportObject} from './airports';

interface SelectAirportProps {
  airports: AirportObject[];
  onSelect?: (newValue: SingleValue<AirportObject>) => void;
  airport: string;
  open?: boolean;
  validation: string;
}

function SelectAirport({
  onSelect,
  airport,
  open,
  airports,
  validation,
}: SelectAirportProps) {
  const [isSearchable, setIsSearchable] = useState(false);

  let airportsUpdate: any = [];

  if (airports?.length) {
    airports?.map((airport: any) =>
      airportsUpdate.push({
        label: airport?.name,
        value: airport?.code,
      }),
    );
  }
  const findIndex = airportsUpdate.findIndex((a: any) => a.value === airport);

  return (
    <SelectAirport_I>
      <label htmlFor="airport">Traveling From *</label>
      <Select
        placeholder="Select airport"
        options={airportsUpdate}
        onChange={onSelect}
        value={airportsUpdate[findIndex]}
        //@ts-ignore
        className={validation.length ? 'select-error' : null}
      />
      {validation.length ? <p className="error">{validation}</p> : null}
    </SelectAirport_I>
  );
}

export default SelectAirport;
