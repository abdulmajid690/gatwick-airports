import React, { useContext } from 'react';
import SelectField from '../../common/Components/SelectField/SelectField';
import { LoginContext } from '../../context/loginContext';
import InputField from '../../common/Components/InputField/InputField';

const EditProfile = () => {
  const { errors, titles, user, handleUserChange, submitEditProfile } =
    useContext(LoginContext);

  return (
    <div className="bg-slate-200 rounded-md p-4 mb-9">
      <div className="title">
        <h3 className="text-primary font-semibold text-xl">Profile Setting</h3>
        <div className="flex items-center mt-4">
          <div className="w-1/5 h-[4px] bg-secondary"></div>
          <div className="w-full h-[2px] bg-slate-300"></div>
        </div>
      </div>
      <form className="profile-setting-form" onSubmit={submitEditProfile}>
        <div className="grid mt-3 lg:grid-cols-3 small:grid-cols-2 gap-4">
          <SelectField
            name="title"
            placeholder="Title"
            options={titles}
            label="Title:*"
            state={user.title}
            setState={handleUserChange}
            error={errors.userTitleError}
            
          />
          <InputField
            type="text"
            name="first_name"
            label="First Name: *"
            state={user.first_name}
            setState={handleUserChange}
            error={errors.userFirstNameError}
          
          />
          <InputField
            type="text"
            name="last_name"
            label="Last Name: *"
            state={user.last_name}
            setState={handleUserChange}
            error={errors.userLastNameError}
            
          />
        </div>
        <div className="grid small:grid-cols-2 gap-4 ">
          <InputField
            type="text"
            name="email"
            label="Email Address: *"
            state={user.email}
            setState={handleUserChange}
            error={errors.userEmailError}
          />
          <InputField
            type="text"
            name="contact_no"
            label="Mobile Number: *"
            state={user.contact_no}
            setState={handleUserChange}
            error={errors.userContactError}
          />
        </div>
        <div className="grid small:grid-cols-2 gap-4 ">
          <InputField
            type="text"
            name="address"
            label="Address: *"
            state={user.address}
            setState={handleUserChange}
          />
          <InputField
            type="text"
            name="postCode"
            label="PostCode: *"
            state={user.postCode}
            setState={handleUserChange}
          />
        </div>
        <div className="mt-2">
          <button
            type="submit"
            className="text-bg bg-secondary text-base py-2 px-4 rounded-md capitalize text-white"
          >
            update profile
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProfile;
