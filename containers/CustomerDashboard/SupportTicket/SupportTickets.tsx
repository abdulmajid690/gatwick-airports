import React, { useContext } from "react";
import SupportForm from "./SupportForm";
import TicketRecord from "./TicketRecord";
import { LoginContext } from "../../../context/loginContext";

interface SupportProps {
  props?: any;
}

const SupportTickets = ({ props }: SupportProps) => {
  const { supportTabLinks, setSupportTabLinks } = useContext(LoginContext);

  const tabs: Record<string, (props: any) => JSX.Element> = {
    record: (props: any) => <TicketRecord />,
    form: (props: any) => <SupportForm />,
  };

  return (
    <div className="bg-slate-200 rounded-md p-4 mb-9 ">
      <div className="title py-4">
        <div className="flex items-center justify-between">
          <div className="small:flex items-center w-full justify-between">
            <h3 className="mr-4 text-primary font-semibold text-xl">
              Support Tickets
            </h3>

            <div className="flex mt-4 small:mt-0 ">
              <button
                className={
                  supportTabLinks === "record"
                    ? "single-tab-btn active bg-secondary p-3 rounded-lg text-sm text-white mr-5 "
                    : "single-tab-btn bg-primary p-3  rounded-lg text-sm text-white  mr-5"
                }
                onClick={() => setSupportTabLinks("record")}
              >
                Ticket List
              </button>
              <button
                className={
                  supportTabLinks === "form"
                    ? "single-tab-btn active bg-secondary p-3 rounded-lg text-sm text-white "
                    : "single-tab-btn bg-primary p-3 rounded-lg text-sm text-white "
                }
                onClick={() => setSupportTabLinks("form")}
              >
                Create New Ticket
              </button>
            </div>
          </div>
        </div>
        <div className="flex items-center mt-2">
          <div className="w-1/5 h-[4px] bg-secondary"></div>
          <div className="w-full h-[2px] bg-slate-300"></div>
        </div>
      </div>
      <div className="support-tabs">{tabs[supportTabLinks](props)}</div>
    </div>
  );
};

export default SupportTickets;
