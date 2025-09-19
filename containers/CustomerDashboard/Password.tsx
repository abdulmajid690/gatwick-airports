import React, { useContext } from 'react';
import InputField from '../../common/Components/InputField/InputField';
import { LoginContext } from '../../context/loginContext';

const Password = () => {
  const {
    errors,
    passwordState,
    storageData,
    handleChangePassword,
    submitPassword,
  } = useContext(LoginContext);

  return (
    <div className="bg-slate-200 rounded-md p-4 mb-9">
      <div className="title">
        <h3 className="text-primary font-semibold text-xl">Reset Password</h3>
        <div className="flex items-center mt-4">
          <div className="w-1/5 h-[4px] bg-secondary"></div>
          <div className="w-full h-[2px] bg-slate-300"></div>
        </div>
      </div>
      <form onSubmit={submitPassword}>
        <div className="exist-password-label bg-[#ffc10763] p-3 my-3 rounded-lg border-2 border-secondary">
          <label className="text-primary font-semibold text-sm small:text-base">
            Your current password is: {storageData.password}
          </label>
        </div>
        <div className="flex flex-col mt-4">
          <InputField
            type="password"
            label="password"
            name="password"
            state={passwordState.password}
            setState={handleChangePassword}
            error={errors.passwordError}
           
          />
          <InputField
            type="password"
            label="confirm password"
            name="confirmPassword"
            state={passwordState.confirmPassword}
            setState={handleChangePassword}
            error={errors.confirmPasswordError}
          />
        </div>
        <div className="mt-1">
          <button
            type="submit"
            className="text-bg bg-secondary text-base text-white py-2 px-4 rounded-md capitalize"
          >
            change password
          </button>
        </div>
      </form>
    </div>
  );
};

export default Password;