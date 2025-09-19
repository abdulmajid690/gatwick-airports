import React from 'react';
import {Select} from './SelectField.style';

interface SelectFieldProps {
  label: string;
  name: string;
  placeholder?: string;
  options: any;
  state: string;
  setState: (e: React.ChangeEvent) => void;
  error?: string;
  className?: string;
}

const SelectField = ({
  label,
  name,
  placeholder,
  options,
  error,
  state,
  setState,
  className,
}: SelectFieldProps) => {
  return (
    <Select className={className}>
      <label>{label}</label>
      <select
        name={name}
        placeholder={placeholder}
        className={error?.length ? `${state ? 'border-none' : 'border'}` : ''}
        value={state}
        onChange={(e) => setState(e)}
      >
        {options.map((option: any, index: number) => {
          return <option key={index}>{option}</option>;
        })}
      </select>
      <p className={state.length ? 'd-none' : 'error-label'}>{error}</p>
    </Select>
  );
};

export default SelectField;
