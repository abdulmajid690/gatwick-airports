import React, { useContext } from 'react';
import Image from 'next/image';
import { FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import avatar from '../../common/images/user-avatar.png';
import { LoginContext } from '../../context/loginContext';
import {HiMail} from 'react-icons/hi'
const Profile = () => {
  const { setLinks, customer } = useContext(LoginContext);
  const { title, first_name, last_name, contact_no, email } = customer;

  return (
    <div className="flex-1.5 sm:flex  flex flex-col sm:flex-row md:items-center items-center justify-center">
      <div className="flex  w-fit items-center justify-center p-2 border-4 border-secondary rounded-full ">
        <Image src={avatar} alt="user avatar" width={150} height={150} />
      </div>
      <div className="details ml-4 sm:w-[60%] w-fit">
        <h3 className=" text-[20px] my-2 font-medium text-primary">{`${title} ${first_name} ${last_name}`}</h3>
        <div className="flex items-center">
          <h4 className="text-[#0000009e] text-[12px] font-semibold">Active User</h4>
          <button
            className="text-bg  text-[12px] font-semibold rounded-md ml-2 text-white  bg-primary p-2 hover:bg-secondary"
            onClick={() => setLinks('editProfile')}
          >
            Edit Profile
          </button>
        </div>
        <div className="mt-2">
          <div className="flex items-center mb-2">
            <FaPhoneAlt className="mr-2 text-primary" />
            <p className="text-14">{contact_no}</p>
          </div>
          
          <div className="flex items-center w-full">
          <HiMail className="mr-2 text-primary" />
            <p className="text-[12px] break-words">{email}</p>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default Profile;
