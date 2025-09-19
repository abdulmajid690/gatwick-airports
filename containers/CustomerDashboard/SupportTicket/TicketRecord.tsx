import React, { useContext } from 'react';
import { LoginContext } from '../../../context/loginContext';
import moment from 'moment';

const TicketRecord = () => {
  const { storageData } = useContext(LoginContext);
  return (
    <div className="p-4">
      {storageData?.ticket?.map((ticket: any, index: number) => {
        const {
          name,
          created_at,
          reference_no,
          ticket_reference_no,
          status,
          contact_no,
        } = ticket;
        return (
          <div key={index} className="bg-white rounded-md shadow-md mb-4 p-4">
            <div className="md:flex justify-between">
              <div className="small:w-1/2 w-full">
                <div className=" flex mb-2 ">
                  <h3 className="text-primary mr-2">Booking Ref:</h3>
                  <p>{reference_no}</p>
                </div>
                <div className=" flex mb-2 ">
                  <h3 className="text-primary mr-2">Ticket Ref:</h3>
                  <p>{ticket_reference_no}</p>
                </div>
                <div className=" flex mb-2 ">
                  <h3 className="text-primary mr-2">Name:</h3>
                  <p>{name}</p>
                </div>
                <div className=" flex mb-2 ">
                  <h3 className="text-primary mr-2">Contact no:</h3>
                  <p>{contact_no}</p>
                </div>
                <div className='mb-2 flex'>
                  <h3 className="text-primary mr-2 ">Dates:</h3>
                  <p>{moment(created_at).format('DD-MM-yyyy')}</p>
                </div>
              </div>
              <div className="small:w-1/2 w-full flex justify-center flex-col">
                <div className="flex items-center small:justify-end">
                  <h3 className="mr-2">Status:</h3>
                  <h5 className="text-green-500 font-semibold mr-2 capitalize">{status}</h5>
                </div>
                <div className="mt-2 flex small:justify-end ">
                  <button className="detail-btn bg-secondary text-white py-2 rounded-lg px-4  ">
                    Detail
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TicketRecord;
