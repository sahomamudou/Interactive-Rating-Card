import React from "react";
import illustrationImage from "/assets/illustration-thank-you.svg";

function ThankYouCard({ rating, setRating, setShowRating }) {
  return (
    <div className="rating-feedback-container">
      <img src={illustrationImage} alt="Thank you illustrator" />

      <div className="rating-result">
        You selected <span id="rating">{rating}</span> out of 5
      </div>

      <h3>Thank you!</h3>

      <p>
        We appreciate you taking the time to give a rating. If you ever need
        more support, don’t hesitate to get in touch!
      </p>
      <button
        onClick={() => {
          setShowRating(true);
          setRating(0);
        }}
        className="rate-again-btn"
      >
        Rate Again
      </button>
    </div>
  );
}

export default ThankYouCard;
