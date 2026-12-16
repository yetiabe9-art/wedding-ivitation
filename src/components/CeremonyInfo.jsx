
import React from "react";
import "./CeremonyInfo.css";
import FloralCorner from "./FloralCorner";

export default function CeremonyInfo() {
  return (
    <section className="ceremony-page">
      <div className="ceremony-card">

        {/* FLORAL DECORATIONS */}
        <FloralCorner position="top-right" />
       

        {/* WEDDING CONTENT */}
        <div className="ceremony-content">

          <h1 className="ceremony-heading">
            CEREMONY INFO
          </h1>

          <p className="ceremony-intro">
            Please join us as we celebrate
            <br />
            the beginning of our life together
          </p>

          {/* COUPLE NAMES */}
          <div className="couple-section">

            <h2 className="couple-name">
              Yani Belachew
            </h2>

            <div className="couple-ampersand">
              &
            </div>

            <h2 className="couple-name">
              Marsilas Ayele
            </h2>

          </div>

          {/* WEDDING DETAILS */}
          <div className="wedding-details">

            <h3>WEDDING CEREMONY</h3>

            <div className="detail-divider"></div>

            <p className="venue">
              Hilton Hotel
            </p>

          </div>

        </div>
      </div>
    </section>
  );
}
