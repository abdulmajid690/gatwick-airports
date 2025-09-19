import React, { useEffect, useState } from "react";
import { Radio } from "pretty-checkbox-react";
import { FaStar } from "react-icons/fa";
import { useRouter } from "next/router";
import apiKey from "../../common/config/apiKey";
import "react-responsive-modal/styles.css";
import { Modal } from "react-responsive-modal";
import reviewValidateForm from "../../common/libs/reviewValidateForm";

interface ReviewFormProps {
  bookingDetail: any;
}

const ReviewForm = ({ bookingDetail }: ReviewFormProps) => {
  const { query, push } = useRouter();
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(0);
  const [state, setState] = useState("");
  const [errors, setErrors] = useState({
    state: "validated",
    title: "",
    comments: "",
  });

  const [singleUserReview, setSingleUserReview] = useState({
    company_id: "",
    email: "",
    fullName: "",
    title: "",
    comments: "",
    recommended: false,
    convenience: 5,
    punctuality: 5,
    customer_service: 5,
    collection_vehicle: 5,
    overall: 5,
  });

  useEffect(() => {
    if (bookingDetail) {
      setTimeout(() => {
        setSingleUserReview({
          ...singleUserReview,
          company_id: `${bookingDetail.company.id}`,
          email: bookingDetail.customer?.email,
          fullName: `${bookingDetail.customer?.first_name} ${bookingDetail.customer?.last_name}`,
        });
      }, 2000);
    }
  }, [bookingDetail]);

  let titleReg = /^[a-z ,.'-]+$/i;

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    e.preventDefault();
    const validate = handleValidate();

    if (!validate) {
      return;
    } else {
      return fetch(`/api/store-review`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          key: apiKey,
          reference: query?.Reference,
          company_id: singleUserReview.company_id,
          fullname: singleUserReview?.fullName,
          email: singleUserReview?.email,
          review_title: singleUserReview?.title,
          comments: singleUserReview?.comments,
          recommend: `${singleUserReview?.recommended ? "yes" : "no"}`,
          convenience: singleUserReview?.convenience,
          punctuality: singleUserReview?.punctuality,
          customer_service: singleUserReview?.customer_service,
          collection_vehicle: singleUserReview?.collection_vehicle,
          overall: singleUserReview?.overall,
        }),
      })
        .then((res) => {
          // console.log('first response', res);
          return res.json();
        })
        .then((json) => {
          // console.log('first response', json);
          if (!json.success) {
            setOpen(true);
            setState(json.errors);
            setTimeout(() => {
              setOpen(false);
              push("/");
            }, 4000);
          }
          if (json.success) {
            setOpen(true);
            setState(`Thanks for your review`);
            setTimeout(() => {
              setOpen(false);
              push("/");
            }, 4000);
          }
          return;
        });
    }
  };

  const handleValidate = () => {
    const validation = reviewValidateForm(singleUserReview);
    setErrors(validation);
    if (validation.state === "validated") {
      return true;
    } else {
      return false;
    }
  };

  const handleChange = (e: React.ChangeEvent) => {
    setSingleUserReview({
      ...singleUserReview,
      //@ts-ignore
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="review-form mt-10 shadow-[0_0_10px_#00000029] rounded-md p-5">
      <Modal open={open} onClose={() => setOpen(false)} center>
        <div className="modal-container p-5">
          <h2 className="text-2xl text-secondPrimary font-semibold text-center">
            {state}
          </h2>
        </div>
      </Modal>
      <form action="" className="form-control" onSubmit={handleSubmit}>
        <div className="input-group">
          <div className="title flex items-center">
            <h4 className="text-base text-primary">
              Would you recommend to a friend?
            </h4>
            <Radio
              checked={singleUserReview.recommended}
              onClick={() =>
                setSingleUserReview({
                  ...singleUserReview,
                  recommended: true,
                })
              }
            >
              Yes
            </Radio>
            <Radio
              checked={!singleUserReview.recommended}
              onClick={() =>
                setSingleUserReview({
                  ...singleUserReview,
                  recommended: false,
                })
              }
            >
              No
            </Radio>
          </div>
          <div className="row mt-10">
            <div className="input-field flex flex-col mt-4">
              <label
                htmlFor="reviewtitle"
                className="text-base text-primary font-semibold mb-3"
              >
                Review Title
              </label>
              <input
                className={`${
                  errors.title
                    ? `${
                        singleUserReview.title
                          ? ""
                          : "border-[#FF0909] border-2"
                      } `
                    : ""
                } sm:text-base text-sm text-darkGray border-[1px] border-[#70707069] rounded h-[40px] px-[10px]`}
                type="text"
                placeholder="title"
                name="title"
                value={singleUserReview.title}
                onChange={(e) => handleChange(e)}
              />
              {errors.title ? (
                <label
                  className={`${
                    singleUserReview.title
                      ? "hidden"
                      : "text-[13px] text-[#FF0909] font-semibold mt-2"
                  }`}
                  htmlFor=""
                >
                  {errors.title}
                </label>
              ) : null}
            </div>
            <div className="input-field flex flex-col mt-4">
              <label
                htmlFor="reviewcomments"
                className="text-base text-primary font-semibold mb-3"
              >
                Review Comments
              </label>
              <textarea
                className={`${
                  errors.title
                    ? `${
                        singleUserReview.comments
                          ? ""
                          : "border-[#FF0909] border-2"
                      } `
                    : ""
                } sm:text-base text-sm text-darkGray border-[1px] border-[#70707069] rounded p-[10px]`}
                placeholder="comments..."
                name="comments"
                rows={5}
                cols={10}
                value={singleUserReview.comments}
                onChange={(e) => handleChange(e)}
              />
              {errors.comments ? (
                <label
                  className={`${
                    singleUserReview.comments
                      ? "hidden"
                      : "text-[13px] text-[#FF0909] font-semibold mt-2"
                  }`}
                  htmlFor=""
                >
                  {errors.comments}
                </label>
              ) : null}
            </div>
          </div>
        </div>
        <div className="rating-container mt-10">
          <div className="title">
            <h3 className="sm:text-3xl text-2xl text-primary font-semibold">
              Your Rating
            </h3>
          </div>
          <div className="rating-counter">
            <div className="single-container flex items-center justify-between py-5">
              <h3 className="text-base text-primary font-semibold max-sm:text-[12px] flex-1">
                Convenience of drop off/collection points
              </h3>
              <div className="stars flex-1 flex items-center justify-end">
                {[...Array(5)].map((_, index) => {
                  let rating = index + 1;
                  return (
                    <FaStar
                      key={index}
                      className={`${
                        rating <= singleUserReview.convenience
                          ? "text-secondary"
                          : "text-[#999]"
                      } text-[18px] mr-[5px] hover:text-secondary`}
                      onClick={() =>
                        setSingleUserReview({
                          ...singleUserReview,
                          convenience: rating,
                        })
                      }
                    />
                  );
                })}
              </div>
            </div>
            <div className="single-container pb-5 flex items-center justify-between">
              <h3 className="text-base text-primary font-semibold max-sm:text-[12px] flex-1">
                Punctuality of service
              </h3>
              <div className="stars flex-1 flex items-center justify-end">
                {[...Array(5)].map((_, index) => {
                  let rating = index + 1;
                  return (
                    <FaStar
                      key={index}
                      className={`${
                        rating <= singleUserReview.punctuality
                          ? "text-secondary"
                          : "text-[#999]"
                      } text-[18px] mr-[5px] hover:text-secondary`}
                      onClick={() =>
                        setSingleUserReview({
                          ...singleUserReview,
                          punctuality: rating,
                        })
                      }
                    />
                  );
                })}
              </div>
            </div>
            <div className="single-container pb-5 flex items-center justify-between">
              <h3 className="text-base text-primary font-semibold max-sm:text-[12px] flex-1">
                Customer service rating
              </h3>
              <div className="stars flex-1 flex items-center justify-end">
                {[...Array(5)].map((_, index) => {
                  let rating = index + 1;
                  return (
                    <FaStar
                      key={index}
                      className={`${
                        rating <= singleUserReview.customer_service
                          ? "text-secondary"
                          : "text-[#999]"
                      } text-[18px] mr-[5px] hover:text-secondary`}
                      onClick={() =>
                        setSingleUserReview({
                          ...singleUserReview,
                          customer_service: rating,
                        })
                      }
                    />
                  );
                })}
              </div>
            </div>
            <div className="single-container pb-5 flex items-center justify-between">
              <h3 className="text-base text-primary font-semibold max-sm:text-[12px] flex-1">
                Process for leaving/collecting vehicle
              </h3>
              <div className="stars flex-1 flex items-center justify-end">
                {[...Array(5)].map((_, index) => {
                  let rating = index + 1;
                  return (
                    <FaStar
                      key={index}
                      className={`${
                        rating <= singleUserReview.collection_vehicle
                          ? "text-secondary"
                          : "text-[#999]"
                      } text-[18px] mr-[5px] hover:text-secondary`}
                      onClick={() =>
                        setSingleUserReview({
                          ...singleUserReview,
                          collection_vehicle: rating,
                        })
                      }
                    />
                  );
                })}
              </div>
            </div>
            <div className="single-container pb-5 flex items-center justify-between">
              <h3 className="text-base text-primary font-semibold max-sm:text-[12px] flex-1 ">
                Over All Ratings
              </h3>
              <div className="stars flex-1 flex items-center justify-end">
                {[...Array(5)].map((_, index) => {
                  let rating = index + 1;
                  return (
                    <FaStar
                      key={index}
                      className={`${
                        rating <= singleUserReview.overall
                          ? "text-secondary "
                          : "text-[#999]"
                      } text-[18px] mr-[5px] hover:text-secondary`}
                      onClick={() =>
                        setSingleUserReview({
                          ...singleUserReview,
                          overall: rating,
                        })
                      }
                    />
                  );
                })}
              </div>
            </div>
          </div>
          <div className="btn-container flex items-center justify-center sm:mt-0 mt-5">
            <button className="submit-btn bg-primary text-white text-base font-semibold py-[10px] sm:px-20 px-[50px] rounded">
              Submit
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ReviewForm;
