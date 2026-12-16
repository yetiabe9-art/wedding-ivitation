
import React from "react";
import "./FloralCorner.css";
import flower from "../assets/flower3.JPG";

function FloralCorner({ position = "top-right" }) {
  return (
    <div className={`floral-corner ${position}`}>
      <img src={flower} alt="Wedding floral decoration" />
    </div>
  );
}

export default FloralCorner;
