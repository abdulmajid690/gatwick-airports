import React, { useContext } from 'react';
import { LoginContext } from '../../context/loginContext';
import moment from 'moment';

const Reviews = () => {
  const { storageData } = useContext(LoginContext);

  return (
    <div className="bg-slate-200 rounded-md p-4 mb-9">
      <div className="title">
        <h3 className="text-primary font-semibold text-xl">Your Reviews</h3>
        <div className="flex items-center mt-4">
          <div className="w-1/5 h-[4px] bg-secondary"></div>
          <div className="w-full h-[2px] bg-slate-300"></div>
        </div>
      </div>
      {}
      {storageData.review?.map((review: any, index: number) => {
        const { full_name, publish_date, overall, comments } = review;
        return (
          <div key={index} className="single-review-list p-4 mt-4 bg-white rounded-lg shadow-md ">
            <div className="small:flex items-center">
              <div className="col flex-1">
                <h3 className="text-secondary font-semibold text-lg capitalize">{full_name}</h3>
              </div>
              <div className="col flex-1">
                <h3 className="text-lg text-primary font-semibold">{overall} out of 5</h3>
              </div>
            </div>
            <div className="comments mt-2">
              <p className="text-slate-500 text-sm">{comments}</p>
            </div>
            <div className="publish-content flex items-center mt-2">
              <h3 className="text-secondary font-semibold text-base">Publish on:</h3>
              <p className="text-slate-500 text-sm ml-2">
                {moment(publish_date).format('DD-MM-yyyy')}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Reviews;
