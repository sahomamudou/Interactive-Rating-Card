import React from "react";

function RatingButtons({ rating, setRating }) {
  const ratings = [1, 2, 3, 4, 5];

  return (
    <div className="buttons">
      {ratings.map((num) => (
        <button
          key={num}
          className={rating === num ? "active" : ""}
          onClick={() => setRating(num)}
        >
          {num}
        </button>
      ))}
    </div>
  );
}

export default RatingButtons;
