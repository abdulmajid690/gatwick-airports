import React, { useState } from "react";
import { VehicleObject } from "../../../common/@types/vehicle";
import { FaTrash, FaPlusCircle } from "react-icons/fa";

//react pretty checkbox
import { Radio } from "pretty-checkbox-react";
import { ProductObject } from "@/common/@types/product";
interface VehicleDetailProps {
  id: number;
  index: number;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>, index: number) => void;
  vehicles: VehicleObject[];
  setVehicles: React.Dispatch<React.SetStateAction<VehicleObject[]>>;
  setAgree: (value: boolean) => void;
  errors: Record<string, string>;
  handleVehicleDiv: (e: React.SyntheticEvent) => void;
  handleRemoveVehicle: (e: React.SyntheticEvent, index: number) => void;
  product: ProductObject;
}

const VehicleDetail = ({
  vehicles,
  setVehicles,
  setAgree,
  id,
  index,
  handleChange,
  errors,
  handleVehicleDiv,
  handleRemoveVehicle,
  product,
}: VehicleDetailProps) => {
  const handleClick = (e: React.SyntheticEvent, id: number) => {
    let newArray = vehicles?.map((vehicle, index) => {
      if (index === id) {
        //@ts-ignore
        if (e.target.value === 'TBC') {
          //@ts-ignore
          return {
            ...vehicle,
            //@ts-ignore
            [e.target.name]: '',
          };
        } else {
          return {
            ...vehicle,
            //@ts-ignore
            [e.target.name]: e.target.value,
          };
        }
      } else {
        return vehicle;
      }
    });
    setVehicles(newArray);
  };

  const handleBlur = (e: React.FocusEvent, id: number) => {
    let existArray = vehicles?.map((vehicle: VehicleObject, index) => {
      if (index === id) {
        //@ts-ignore
        if (e.target.value === '') {
          if (product?.quote && product?.token) {
            return {
              ...vehicle,
              //@ts-ignore
              [e.target.name]: '',
            };
          } else {
            return {
              ...vehicle,
              //@ts-ignore
              [e.target.name]: 'TBC',
            };
          }
          return {
            ...vehicle,
            //@ts-ignore
            [e.target.name]: 'TBC',
          };
        } else {
          return {
            ...vehicle,
            //@ts-ignore
            [e.target.name]: e.target.value,
          };
        }
      } else {
        return vehicle;
      }
    });
    setVehicles(existArray);
  };

  return (
    <div className="vehicle-detail-container bg-white shadow-[0_3px_13px_#00000029] border border-primary p-5 mb-5 rounded-[9px]" onBlur={(e) => handleBlur(e, id)}>
      <div className="header-wrapper flex flex-col">
        
        <div className="flex sm:items-center items-start xxs:flex-row flex-col justify-between md:px-2 px-0">
        <div className="title">
          <h2 className="sm:text-3xl text-[20px] text-[#2E2E2E] font-bold">
            Vehicle {vehicles?.length > 1 ? index + 1 : null} Details
          </h2>
        </div>
          <div className="btn-container flex items-center ">
            {index > 0 ? (
              <button
                className="remove-vehicles flex items-center bg-[#fd4747] sm:p-2 p-1 sm:text-sm text-[12px] text-white mr-2 rounded"
                onClick={(e) => handleRemoveVehicle(e, index)}
              >
                Remove car
                <FaTrash className="ml-2" />
              </button>
            ) : null}
            <button
              className={
                product.quote && product.token
                  ? "hidden"
                  : "add-vehicles bg-primary flex items-center sm:p-2 p-1 sm:text-sm text-[12px] text-white rounded"
              }
              onClick={(e) => handleVehicleDiv(e)}
            >
              Add Extra car
              <FaPlusCircle className="ml-2" />
            </button>
          </div>
        </div>
      </div>
      <div className="input-group grid sm:grid-cols-2 grid-cols-1 gap-x-[25px] mt-3">
          <div className="input-field flex flex-col mb-3">
            <label className="sm:text-base text-sm text-[#2E2E2E] font-medium mb-[5px]">
              Make*
            </label>
            <input
              type="text"
              name="make"
              placeholder="make"
              value={vehicles[index].make}
              onChange={(ev) => handleChange(ev, id)}
              onClick={(e) => handleClick(e, id)}
              className={`${
                //@ts-ignore
                errors?.some((error: any) => error.label === "make")
                  ? `${
                      vehicles[index].make.length
                        ? "border-[#70707069]"
                        : "border-[#FF0909]"
                    }`
                  : null
              } sm:text-base text-sm text-darkGray border-[1px] border-[#70707069] rounded h-[40px] px-[10px]`}
            />
            
          </div>
          <div className="input-field flex flex-col mb-3">
            <label className="sm:text-base text-sm text-[#2E2E2E] font-medium mb-[5px]">
              Model*
            </label>
            <input
              type="text"
              name="model"
              placeholder="model"
              value={vehicles[index].model}
              onChange={(ev) => handleChange(ev, id)}
              onClick={(e) => handleClick(e, id)}
              className={`${
                //@ts-ignore
                errors?.some((error: any) => error.label === "model")
                  ? `${
                      vehicles[index].model.length
                        ? "border-[#70707069]"
                        : "border-[#FF0909]"
                    }`
                  : null
              } sm:text-base text-sm text-darkGray border-[1px] border-[#70707069] rounded h-[40px] px-[10px]`}
            />
            
          </div>
          <div className="input-field flex flex-col mb-3">
            <label className="sm:text-base text-sm text-[#2E2E2E] font-medium mb-[5px]">
              Color*
            </label>
            <input
              type="text"
              name="color"
              placeholder="color"
              value={vehicles[index].color}
              onChange={(ev) => handleChange(ev, id)}
              onClick={(e) => handleClick(e, id)}
              className={`${
                //@ts-ignore
                errors?.some((error: any) => error.label === "color")
                  ? `${
                      vehicles[index].color.length
                        ? "border-[#70707069]"
                        : "border-[#FF0909]"
                    }`
                  : null
              } sm:text-base text-sm text-darkGray border-[1px] border-[#70707069] rounded h-[40px] px-[10px]`}
            />
            
          </div>
          <div className="input-field flex flex-col mb-3">
            <label className="sm:text-base text-sm text-[#2E2E2E] font-medium mb-[5px]">
              Reg No*
            </label>
            <input
              type="text"
              name="reg_no"
              placeholder="regnumber"
              value={vehicles[index].reg_no}
              onChange={(ev) => handleChange(ev, id)}
              onClick={(e) => handleClick(e, id)}
              className={`${
                //@ts-ignore
                errors?.some((error: any) => error.label === "reg_no")
                  ? `${
                      vehicles[index].reg_no.length
                        ? "border-[#70707069]"
                        : "border-[#FF0909]"
                    }`
                  : null
              } sm:text-base text-sm text-darkGray border-[1px] border-[#70707069] rounded h-[40px] px-[10px]`}
            />
          
          </div>
        </div>
      
    </div>
  );
};

export default VehicleDetail;
