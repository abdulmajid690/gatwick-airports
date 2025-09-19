import React, { createContext, useEffect, useState } from "react";
import validateReferenceForm from "../common/libs/validateReferenceForm";
import validateEmailForm from "../common/libs/validateEmailForm";
import { useRouter } from "next/router";
import apiKey from "../common/config/apiKey";
import fetchLogout from "../common/libs/fetchLogout";
import validateEditProfile from "../common/libs/validateEditProfile";
import validatePassword from "../common/libs/validatePassword";
import validateSupportForm from "../common/libs/validateSupportForm";
import fetchUpdateProfile from "../common/libs/fetchUpdateProfile";
import fetchChangePassword from "../common/libs/fetchChangePassword";
import fetchTicket from "../common/libs/fetchTicket";
import getSingleUserDetails from "../common/libs/getSingleUserDetails";
import moment from "moment";
import fetchProduct from "@/common/libs/fetchProduct";

const LoginContext = createContext();

const LoginProvider = ({ children }) => {
  const { push, pathname } = useRouter();

  // STATES

  const [isLoad, setIsLoad] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadEmail, setIsLoadEmail] = useState(false);
  const [referenceAndEmail, setReferenceAndEmail] = useState({
    bookingReference: "",
    email: "",
  });
  const [emailAndNumber, setEmailAndNumber] = useState({
    emailAddress: "",
    vehicleOrReg_no: "",
  });
  const [errors, setErrors] = useState({
    state: "validated",
    referenceError: "",
    emailError: "",
    vehicleOrReg_noError: "",
    emailAddressError: "",
    userTitleError: "",
    userFirstNameError: "",
    userLastNameError: "",
    userEmailError: "",
    userContactError: "",
    passwordError: "",
    confirmPasswordError: "",
    bookingReferenceError: "",
    fullNameError: "",
    mobileNumberError: "",
    supportEmailError: "",
    departmentError: "",
    subjectError: "",
    messageError: "",
    agreeError: "",
  });
  const [isLogin, setIsLogin] = useState(false);
  const [storageData, setStorageData] = useState({});
  const [logoutEmail, setLogoutEmail] = useState("");
  const [links, setLinks] = useState("booking");
  const [supportTabLinks, setSupportTabLinks] = useState("record");
  const [bookingTabLinks, setBookingTabLinks] = useState("completed");
  const [show, setShow] = useState({
    isShow: false,
    alert: "",
    message: "",
  });
  const [bookings, setBookings] = useState([]);
  const [customer, setCustomer] = useState({});
  const [status, setStatus] = useState("");
  const [openBookingDetailsModal, setOpenBookingDetailsModal] = useState(false);
  const [amendBookingModal, setAmendBookingModal] = useState(false);
  const [extendBookingModal, setExtendBookingModal] = useState(false);
  const [amendForm, setAmendForm] = useState({
    departureDate: "",
    departureTime: "",
    arrivalDate: "",
    arrivalTime: "",
    departureTerminal: "",
    departureFlight: "",
    arrivalTerminal: "",
    arrivalFlight: "",
    title: "",
    first_name: "",
    sure_name: "",
    contact_no: "",
    address: "",
    postCode: "",
    make: "",
    model: "",
    color: "",
    reg_no: "",
    agree: false,
  });
  const [extendForm, setExtendForm] = useState({
    departureDateTime: "",
    arrivalDateTime: "",
  });
  // UPDATE PROFILE STATE
  const [user, setUser] = useState({
    title: "",
    first_name: "",
    last_name: "",
    email: "",
    contact_no: "",
    address: "",
    postCode: "",
  });
  const [passwordState, setPasswordState] = useState({
    password: "",
    confirmPassword: "",
  });
  const [ticketForm, setTicketForm] = useState({
    bookingReference: "",
    full_name: "",
    mobile_number: "",
    email: "",
    department: "",
    subject: "",
    message: "",
    images: [],
    agree: false,
  });
// TITLES
  const titles = ["", "Mr", "Mrs", "Miss", "Ms", "Dr"];
  const departments = ["", "booking", "amendment", "cancellation"];
  const terminals = [
    "Terminal 1",
    "Terminal 2",
    "Terminal 3",
    "Terminal 4",
    "Terminal 5",
    "South Terminal",
    "North Terminal",
    "TBC",
    "Main Terminal",
  ];
// GET DATA FROM SESSION STORAGE
  useEffect(() => {
    if (pathname === "/customer") {
      setStorageData(JSON.parse(sessionStorage.getItem("user")));
    }
  }, [pathname]);

  useEffect(() => {
    if (storageData) {
      setBookings(storageData.booking);
      storageData.booking?.map((book) => {
        console.log('book', book)
        const { booking_details } = book;
        const { title, first_name, last_name, email, contact_no } =
          book.booking_details.customer;
        let departureTimeStr = booking_details.departure_time.slice(0, -3);
        let arrivalTimeStr = booking_details.arrival_time.slice(0, -3);
        setAmendForm({
          ...amendForm,
          departureDate: booking_details.departure_date,
          departureTime: departureTimeStr,
          arrivalDate: booking_details.arrival_date,
          arrivalTime: arrivalTimeStr,
          departureTerminal: booking_details.departure_terminal,
          departureFlight: booking_details.departure_flight_no,
          arrivalTerminal: booking_details.arrival_terminal,
          arrivalFlight: booking_details.arrival_flight_no,
          title: title,
          first_name: first_name,
          sure_name: last_name,
          contact_no: contact_no,
          make: booking_details.vehicle.make,
          model: booking_details.vehicle.model,
          color: booking_details.vehicle.color,
          reg_no: booking_details.vehicle.reg_no,
        });
        // setExtendForm({
        //   ...extendForm,
        //   departureDate: booking_details.departure_date,
        //   departureTime: departureTimeStr,
        //   arrivalDate: booking_details.arrival_date,
        //   arrivalTime: arrivalTimeStr,
        // });
        setLogoutEmail(book.booking_details.customer?.email);
        setCustomer(book.booking_details?.customer);
        setUser({
          ...book.booking_details?.customer,
          ...user,
          title: title,
          first_name: first_name,
          last_name: last_name,
          email: email,
          contact_no: contact_no,
        });
      });
    }
  }, [storageData]);

  // HANDLE FUNCTIONS
  // changing reference state
  const handleReferenceChange = (e) => {
    setReferenceAndEmail({
      ...referenceAndEmail,
      [e.target.name]: e.target.value,
    });
  };
  // changing email state
  const handleEmailChange = (e) => {
    setEmailAndNumber({
      ...emailAndNumber,
      [e.target.name]: e.target.value,
    });
  };
  // changing user state
  const handleUserChange = (e) => {
    setUser({
      ...user,
      // @ts-ignore
      [e.target.name]: e.target.value,
    });
  };
  // open login form
  const handleOpenLoginForm = () => {
    setIsLogin(true);
  };
  // close login form
  const handleCloseLoginForm = () => {
    setIsLogin(false);
  };

  // change password state
  const handleChangePassword = (e) => {
    setPasswordState({
      ...passwordState,
      [e.target.name]: e.target.value,
    });
  };
  // change ticket state
  const handleTicketChange = (e) => {
    setTicketForm({
      ...ticketForm,
      [e.target.name]: e.target.value,
    });
  };
  // change amend state
  const handleChangeAmendForm = (e) => {
    setAmendForm({
      ...amendForm,
      [e.target.name]: e.target.value,
    });
  };
  // submit Booking Reference with Email

  const submitReferenceWithEmail = async (e) => {
    e.preventDefault();
    setIsLoad(true); // Start loading

    const validation = handleReferenceValidation();
    if (!validation) {
      setIsLoad(false); // Stop loading
      return;
    }
    try {
      const response = await fetch(`/api/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          key: apiKey,
          email: referenceAndEmail.email,
          common: "",
          reference_no: referenceAndEmail.bookingReference,
        }),
      });

      const json = await response.json();
      if (json.success && json.response_code === 200) {
        setShow({
          isShow: true,
          alert: "success",
          message: json.message,
        });

        sessionStorage.setItem("user", JSON.stringify(json.data));
        // push('/customer');
        // handleCloseLoginForm();
        setTimeout(() => {
          setShow({
            isShow: false,
            alert: "",
            message: "",
          });
          push("/customer");
          handleCloseLoginForm();
        }, 2000);

        setReferenceAndEmail({
          bookingReference: "",
          email: "",
        });
      } else {
        setShow({
          isShow: true,
          alert: "danger",
          message: json.message,
        });

        setTimeout(() => {
          setShow({
            isShow: false,
            alert: "",
            message: "",
          });
        }, 4000);
      }
    } catch (error) {
    } finally {
      setIsLoad(false); // Stop loading
    }
  };
  // submit email with mobile or Registered Vehicle Number

  const submitEmailWithMobileOrRegNumber = async (e) => {
    e.preventDefault();
    setIsLoadEmail(true); // Start loading

    const validation = handleEmailValidation();
    if (!validation) {
      setIsLoadEmail(false); // Stop loading
      return;
    }

    try {
      const response = await fetch(`/api/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          key: apiKey,
          email: emailAndNumber.emailAddress,
          common: emailAndNumber.vehicleOrReg_no,
          reference_no: "",
        }),
      });

      const json = await response.json();

      if (json.success && json.response_code === 200) {
        setShow({
          isShow: true,
          alert: "success",
          message: json.message,
        });

        setTimeout(() => {
          setShow({
            isShow: false,
            alert: "",
            message: "",
          });
          push("/customer");
          handleCloseLoginForm();
        }, 2000);

        setEmailAndNumber({
          emailAddress: "",
          vehicleOrReg_no: "",
        });

        sessionStorage.setItem("user", JSON.stringify(json.data));
      } else {
        setShow({
          isShow: true,
          alert: "danger",
          message: json.message,
        });

        setTimeout(() => {
          setShow({
            isShow: false,
            alert: "",
            message: "",
          });
        }, 4000);
      }
    } catch (error) {
      // Handle fetch error
    } finally {
      setIsLoadEmail(false); // Stop loading
    }
  };
  // submit edit profile
  const submitEditProfile = async (e) => {
    e.preventDefault();
    const validated = handleEditProfileValidation();
    if (!validated) {
      // console.log('salam');
      return;
    } else {
      const updateProfileResponse = await fetchUpdateProfile({
        token: storageData?.token,
        user,
      });
      const getAllData = await getSingleUserDetails({
        token: storageData?.token,
        email: logoutEmail,
      });

      if (
        updateProfileResponse.success &&
        updateProfileResponse.response_code === 200
      ) {
        if (getAllData.success && getAllData.response_code === 200) {
          console.log("salam");
          sessionStorage.setItem(
            "user",
            JSON.stringify({
              ...getAllData?.data,
              token: storageData?.token,
            })
          );
          // window.location.reload();
        }
      }
      console.log("updateProfileResponse", updateProfileResponse);
      console.log("getAllData", getAllData);
    }
  };
  // submit password
  const submitPassword = async (e) => {
    e.preventDefault();
    const validate = handlePasswordValidation();
    if (!validate) {
      return;
    } else {
      const response = await fetchChangePassword({
        token: storageData?.token,
        email: logoutEmail,
        password: passwordState.password,
      });
      console.log("updated profile", response);
    }
  };
  // submit extend
  const handleSubmitExtendBooking = async (e) => {
    e.preventDefault();
    const product = await fetchProduct({
      key: apiKey,
      airport: extendForm?.airport || "",
      departure: moment(extendForm?.departureDateTime).format("DD-MM-yyyy HH:mm"),
      arrival: moment(extendForm?.arrivalDateTime).format("DD-MM-yyyy HH:mm"),
      sku: extendForm?.sku || "",
      discount_code: extendForm?.discountCode || "",
      return_response: "full",
    })
    let price = parseFloat(product?.price) - parseFloat(extendForm?.price);
    
    console.log("product", product)
    
    console.log("price", price)
  };
  // submit ticket
  const submitTicket = async (e) => {
    e.preventDefault();
    const validate = handleSupportFormValidation();
    if (!validate) {
      return;
    } else {
      const ticketResponse = await fetchTicket({
        token: storageData?.token,
        reference_no: ticketForm.bookingReference,
        name: ticketForm.full_name,
        email: ticketForm.email,
        contact_no: ticketForm.mobile_number,
        type: ticketForm.department,
        subject: ticketForm.subject,
        instructions: ticketForm.message,
      });
      const getAllData = await getSingleUserDetails({
        token: storageData?.token,
        email: logoutEmail,
      });
      if (ticketResponse.success && ticketResponse.response_code === 200) {
        if (getAllData.success && getAllData.response_code === 200) {
          console.log("salam");
          sessionStorage.setItem(
            "user",
            JSON.stringify({
              ...getAllData?.data,
              token: storageData?.token,
            })
          );
          window.location.reload();
        }
      }
      console.log("ticketResponse", ticketResponse);
      console.log("getAllData", getAllData);
      // console.log('ticket response', response);
    }
  };
  // Logout user
  const LogoutToDashboard = async () => {
    const logout = await fetchLogout({
      token: storageData?.token,
      email: logoutEmail,
    });
    if (logout.success && logout.response_code === 200) {
      push("/");
      setLogoutEmail("");
    }
  };
  // click to go review page
  const handleAddReview = (path, reference) => {
    push(`${path}?Reference=${reference}`);
  };
  // reference validation
  const handleReferenceValidation = () => {
    const validate = validateReferenceForm(referenceAndEmail);
    setErrors(validate);
    if (validate.state != "validated") {
      return false;
    } else {
      return true;
    }
  };
  // email validation
  const handleEmailValidation = () => {
    const validate = validateEmailForm(emailAndNumber);
    setErrors(validate);
    if (validate.state != "validated") {
      return false;
    } else {
      return true;
    }
  };
  // edit profile form validation
  const handleEditProfileValidation = () => {
    let validation = validateEditProfile(user);
    setErrors(validation);
    if (validation.state != "validated") {
      return false;
    } else {
      return true;
    }
  };
  // password state validation
  const handlePasswordValidation = () => {
    const validation = validatePassword(passwordState);
    setErrors(validation);
    if (validation.state != "validated") {
      return false;
    } else {
      return true;
    }
  };
  // support validation
  const handleSupportFormValidation = () => {
    const validation = validateSupportForm(ticketForm);
    setErrors(validation);
    if (validation.state != "validated") {
      return false;
    } else {
      return true;
    }
  };

  return (
    <LoginContext.Provider
      value={{
        referenceAndEmail,
        setReferenceAndEmail,
        emailAndNumber,
        setEmailAndNumber,
        errors,
        show,
        setShow,
        isLogin,
        setIsLogin,
        storageData,
        links,
        setLinks,
        setLogoutEmail,
        customer,
        user,
        setUser,
        bookings,
        passwordState,
        setPasswordState,
        ticketForm,
        setTicketForm,
        supportTabLinks,
        setSupportTabLinks,
        bookingTabLinks,
        setBookingTabLinks,
        status,
        setStatus,
        openBookingDetailsModal,
        setOpenBookingDetailsModal,
        amendBookingModal,
        extendBookingModal,
        setAmendBookingModal,
        setExtendBookingModal,
        amendForm,
        setAmendForm,
        extendForm,
        setExtendForm,
        titles,
        departments,
        terminals,
        handleOpenLoginForm,
        handleCloseLoginForm,
        handleReferenceChange,
        handleEmailChange,
        handleUserChange,
        isLoad,
        isLoading,
        isLoadEmail,
        setIsLoading,
        handleChangePassword,
        handleTicketChange,
        handleChangeAmendForm,
        handleReferenceValidation,
        handleEmailValidation,
        handlePasswordValidation,
        handleSupportFormValidation,
        handleAddReview,
        handleSubmitExtendBooking,
        submitEditProfile,
        submitReferenceWithEmail,
        submitEmailWithMobileOrRegNumber,
        submitPassword,
        submitTicket,
        LogoutToDashboard,
        
      }}
    >
      {children}
    </LoginContext.Provider>
  );
};

export { LoginContext, LoginProvider };
