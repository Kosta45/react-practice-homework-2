import React from "react";
import PropTypes from "prop-types";

function GoBackNaviagte({ onClick }) {
  return (
    <button className="go-back" onClick={onClick}>
      <img
        className="go-back-icon"
        height="30"
        width="30"
        src="/icons/go-back-arrow.svg"
        alt="Go back"
      />
    </button>
  );
}

GoBackNaviagte.propTypes = {
  onClick: PropTypes.func,
};

export default GoBackNaviagte;
