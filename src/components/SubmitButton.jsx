import React from "react";

const SubmitButton = ({ handleSubmit }) => {
  return (
    <div className="submit-button-wrapper">
      <button className="submit" onClick={handleSubmit}>
        Submit
      </button>
    </div>
  );
};

export default SubmitButton;
