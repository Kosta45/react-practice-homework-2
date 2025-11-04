import React from "react";
import PropTypes from "prop-types";

function DesiredCount({ count }) {
  return (
    <button className="desired">
      <img
        className="desired-icon"
        height="30"
        width="30"
        src={
          count === 0 ? "/icons/desired-star.svg" : "/icons/desired-yellow.svg"
        }
        alt="basket"
      />
      <span>{count}</span>
    </button>
  );
}

DesiredCount.propTypes = {
  count: PropTypes.number,
};

export default DesiredCount;
