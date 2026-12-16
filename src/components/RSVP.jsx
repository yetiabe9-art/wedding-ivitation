
import React, { useState } from "react";
import "./RSVP.css";
import FloralCorner from "./FloralCorner";
import guestList from "./guestList";

export default function RSVP() {
  const [code, setCode] = useState("");
  const [guest, setGuest] = useState(null);
  const [guestCount, setGuestCount] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  // FIND GUEST USING FULL NAME
  const checkInvitation = (e) => {
    e.preventDefault();

    const enteredName = code.trim().toLowerCase();

    const foundGuest = guestList.find(
      (person) =>
        person.name.trim().toLowerCase() === enteredName
    );

    if (foundGuest) {
      setGuest(foundGuest);
      setGuestCount(1);
      setSubmitted(false);
      setError("");
    } else {
      setGuest(null);
      setError("Sorry, we couldn't find your invitation. Please check your full name.");
    }
  };

  // CONFIRM ATTENDANCE
  const handleRSVP = (e) => {
    e.preventDefault();

    if (
      guestCount < 1 ||
      guestCount > guest.guestsAllowed
    ) {
      return;
    }

    setSubmitted(true);
  };

  return (
    <section className="rsvp-section">
      <div className="rsvp-card">

        <FloralCorner position="top-right" />

        <div className="rsvp-content">

          {!guest ? (
            <>
              <h2>Find Your Invitation</h2>

              <p>
                Please enter your full name to view your invitation.
              </p>

              <form onSubmit={checkInvitation}>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    setError("");
                  }}
                  required
                />

                <button type="submit">
                  VIEW MY INVITATION
                </button>
              </form>

              {error && (
                <p className="rsvp-error">
                  {error}
                </p>
              )}
            </>
          ) : (
            <>
              <span className="rsvp-subtitle">
                YOU ARE CORDIALLY INVITED
              </span>

              <h2>Wedding Invitation</h2>

              <div className="rsvp-divider">✧</div>

              <p className="guest-greeting">
                Dear {guest.name},
              </p>

              <p>
                You are warmly invited to celebrate
                <br />
                the wedding of
              </p>

              <h3 className="invitation-names">
                Yani Belachew
                <span>&</span>
                Marsilas Ayele
              </h3>

              <p className="invitation-message">
                Your presence would mean so much to us
                as we begin this beautiful journey together.
              </p>

              <div className="invitation-venue">
                <span>WEDDING CEREMONY</span>
                <h3>Hilton Hotel</h3>
              </div>

              <div className="rsvp-divider">✧</div>

              <h3 className="rsvp-heading">
                Kindly Confirm Your Attendance
              </h3>

              <p>
                You are invited for up to {guest.guestsAllowed}{" "}
                {guest.guestsAllowed === 1 ? "person" : "people"}.
              </p>

              <form onSubmit={handleRSVP}>
                <input
                  type="number"
                  min="1"
                  max={guest.guestsAllowed}
                  value={guestCount}
                  onChange={(e) =>
                    setGuestCount(Number(e.target.value))
                  }
                  required
                />

                <button type="submit">
                  CONFIRM ATTENDANCE
                </button>
              </form>

              {submitted && (
                <p className="rsvp-success">
                  Thank you, {guest.name}! We look forward to
                  celebrating with you.
                </p>
              )}

              <button
                type="button"
                className="back-button"
                onClick={() => {
                  setGuest(null);
                  setCode("");
                  setSubmitted(false);
                  setError("");
                }}
              >
                BACK
              </button>

              <div className="rsvp-footer">
                WITH LOVE, YANI & MARSILAS
              </div>
            </>
          )}

        </div>
      </div>
    </section>
  );
}
