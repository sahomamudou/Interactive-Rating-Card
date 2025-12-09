import React, { useState } from "react";
import RatingContainer from "./components/RatingContainer.jsx";
import ThankYouCard from "./components/ThankYouCard.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  const [showRating, setShowRating] = useState(true);
  const [rating, setRating] = useState(0);

  const handleSubmit = () => {
    if (rating > 0 && rating <= 5) {
      setShowRating(false);
    }
  };

  return (
    <>
      <main>
        <h1>Interactive Rating Component</h1>
        <div className="card">
          {showRating ? (
            <RatingContainer
              rating={rating}
              setRating={setRating}
              handleSubmit={handleSubmit}
            />
          ) : (
            <ThankYouCard
              rating={rating}
              setRating={setRating} // Pass setRating
              setShowRating={setShowRating} // Pass setShowRating
            />
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
