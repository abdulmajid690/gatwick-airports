import React from 'react';

interface InputProps {
  type: string;
  label: string;
  name: string;
  state: string;
  setState: (e: React.ChangeEvent) => void;
  error?: string;
  className?:string;
}

const InputField = ({
  label,
  name,
  type,
  error,
  state,
  setState,
  className,
}: InputProps) => {
  return (
    <div className="mb-4 flex flex-col z-50">
      <label className="text-primary md:text-[16px] text-[14px] mb-1">{label}</label>
      <input
        type={type}
        name={name}
        className={`${
          error?.length ? (state ? 'border-none' : 'border-red-500 ') : ''
        } border border-[#bbb] rounded px-4 py-2 text-base ${className}`}
        value={state}
        onChange={(e) => setState(e)}
      />
      <p
        className={`${
          error?.length ? (state.length ? 'hidden' : 'text-red-500') : ''
        } text-sm mt-1`}
      >
        {error}
      </p>
    </div>
  );
};

export default InputField;
