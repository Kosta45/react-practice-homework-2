import React from "react";
import PropTypes from "prop-types";

function GoHomeNaviagte({ onClick }) {
  return (
    <button className="go-home" onClick={onClick}>
      <img
        className="go-home-icon"
        height="30"
        width="30"
        src="/icons/go-home.svg"
        alt="Go Home"
      />
    </button>
  );
}

GoHomeNaviagte.propTypes = {
  onClick: PropTypes.func,
};

export default GoHomeNaviagte;
