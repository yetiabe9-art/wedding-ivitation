
import React from "react";
import "./SaveTheDate.css";

import flowerImage from "../assets/flower3.JPG";
import couplePhoto from "../assets/picture 3.jpg";


function SaveTheDate() {
  return (
    <section className="save-date-page">

      <h1 className="save-date-title">
        SAVE THE DATE
      </h1>

      <div className="invitation-container">

        {/* Couple photograph */}
        <div className="couple-photo">
          <img src={couplePhoto} alt="Wedding couple" />
        </div>

        {/* Burgundy and ivory flowers */}
        <div className="flower-decoration">
          <img src={flowerImage} alt="Burgundy peonies" />
        </div>

        {/* Envelope */}
        <div className="envelope">

          <div className="envelope-back"></div>

          <div className="envelope-left"></div>

          <div className="envelope-right"></div>

          <div className="envelope-front"></div>

          {/* Wax seal */}
          <div className="wax-seal">
            <span>♡</span>
          </div>

        </div>

      </div>
  
    </section>
    
  );
}

export default SaveTheDate;
