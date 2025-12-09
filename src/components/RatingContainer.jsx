import React from "react";
import starIcon from "/assets/icon-star.svg";
import RatingButtons from "./RatingButton";
import SubmitButton from "./SubmitButton";

function RatingContainer({ rating, setRating, handleSubmit }) {
  return (
    <div className="rating-container">
      <div className="star-icon-wrapper">
        <img src={starIcon} alt="Rating Star Icon" />
      </div>

      <h3>How did we do?</h3>

      <p>
        Please let us know how we did with your support request. All feedback is
        appreciated to help us improve our offering!
      </p>

      <RatingButtons rating={rating} setRating={setRating} />
      <SubmitButton handleSubmit={handleSubmit} />
    </div>
  );
}

export default RatingContainer;
