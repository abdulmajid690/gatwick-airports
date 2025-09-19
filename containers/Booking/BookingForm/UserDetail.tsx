import React from "react";
import { BookingFrom } from "../../../hooks/useBookingForm";
import {title, people} from "./TitleOptions";
interface UserDetailProps {
  form: BookingFrom;
  setFormField: (label: string, value: string) => void;
  errors: any;
}

const UserDetail = ({ form, setFormField, errors }: UserDetailProps) => {
  return (
    <div className="user-detail-container">
      <div className="title mb-5">
        <h2 className="sm:text-3xl text-[20px] text-[#2E2E2E] font-bold">
          Contact Details
        </h2>
      </div>
      <div className="input-group grid sm:grid-cols-2 grid-cols-1 gap-x-[25px]">
        <div className="select-field flex flex-col mb-3">
          <label className="sm:text-base text-sm text-[#2E2E2E] font-medium mb-[5px] capitalize">
            title*
          </label>
          <select
            name="title"
            value={form.title}
            placeholder="title"
            onChange={(e) => setFormField("title", e.target.value)}
            className={`${
              //@ts-ignore
              errors?.some((error: any) => error.label === "title")
                ? `${
                    form.title.length
                      ? "border-[#70707069]"
                      : "border-[#FF0909]"
                  }`
                : null
            } sm:text-base text-sm text-darkGray border-[1px] border-[#70707069] rounded h-[40px] px-[10px]`}
          >
            {title.map((o, index) => (
              <option key={index}>{o}</option>
            ))}
          </select>
         
         
        </div>
        <div className="input-field flex flex-col mb-3">
          <label className="sm:text-base text-sm text-[#2E2E2E] font-medium mb-[5px]">
            First Name*
          </label>
          <input
            type="text"
            placeholder="First name"
            name="firstName"
            value={form.first_name}
            onChange={(e) => setFormField("first_name", e.target.value)}
            className={`${
              //@ts-ignore
              errors?.some((error: any) => error.label === "first_name")
                ? `${
                    form.first_name.length
                      ? "border-[#70707069]"
                      : "border-[#FF0909]"
                  }`
                : null
            } sm:text-base text-sm text-darkGray border-[1px] border-[#70707069] rounded h-[40px] px-[10px]`}
          />
          
        </div>
        <div className="input-field flex flex-col mb-3">
          <label className="sm:text-base text-sm text-[#2E2E2E] font-medium mb-[5px]">
            Last Name*
          </label>
          <input
            type="text"
            placeholder="Last name"
            name="lastName"
            value={form.last_name}
            onChange={(e) => setFormField("last_name", e.target.value)}
            className={`${
              //@ts-ignore
              errors?.some((error: any) => error.label === "last_name")
                ? `${
                    form.last_name.length
                      ? "border-[#70707069]"
                      : "border-[#FF0909]"
                  }`
                : null
            } sm:text-base text-sm text-darkGray border-[1px] border-[#70707069] rounded h-[40px] px-[10px]`}
          />
       
        </div>
        <div className="input-field flex flex-col mb-3">
          <label className="sm:text-base text-sm text-[#2E2E2E] font-medium mb-[5px]">
            Email*
          </label>
          <input
            type="text"
            placeholder="Enter your email"
            name="email"
            value={form.email}
            onChange={(e) => setFormField("email", e.target.value)}
            className={`${
              //@ts-ignore
              errors?.some((error: any) => error.label === "email")
                ? `${
                    form.email.length
                      ? "border-[#70707069]"
                      : "border-[#FF0909]"
                  }`
                : null
            } sm:text-base text-sm text-darkGray border-[1px] border-[#70707069] rounded h-[40px] px-[10px]`}
          />
          
        </div>
        <div className="input-field flex flex-col mb-3">
          <label className="sm:text-base text-sm text-[#2E2E2E] font-medium mb-[5px]">
            Contact Number*
          </label>
          <input
            type="text"
            placeholder="Enter your mobile number"
            name="contact_no"
            value={form.contact_no}
            onChange={(e) => setFormField("contact_no", e.target.value)}
            maxLength={15}
            className={`${
              //@ts-ignore
              errors?.some((error: any) => error.label === "contact_no")
                ? `${
                    form.contact_no.length
                      ? "border-[#70707069]"
                      : "border-[#FF0909]"
                  }`
                : null
            } sm:text-base text-sm text-darkGray border-[1px] border-[#70707069] rounded h-[40px] px-[10px]`}
          />
          
        </div>
        <div className="select-field flex flex-col mb-3">
          <label className="sm:text-base text-sm text-[#2E2E2E] font-medium mb-[5px]">
            People*
          </label>
          <select
            name="people"
            value={form.no_of_peoples}
            onChange={(e) => setFormField("no_of_peoples", e.target.value)}
            className="sm:text-base text-sm text-darkGray border-[1px] border-[#70707069] rounded h-[40px] px-[10px]"
          >
            {people?.map((p: any, index: number) => {
              return (
                <option
                  className="sm:text-base text-sm capitalize"
                  key={index}
                  value={p}
                >
                  {p}
                </option>
              );
            })}
          </select>
        </div>
      </div>
    </div>
  );
};

export default UserDetail;
