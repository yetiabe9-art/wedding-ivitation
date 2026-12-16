
import React from "react";
import { MapPin, Navigation } from "lucide-react";
import hotelImage from "../assets/images (1).jpg";
import "./WeddingLocation.css";

function WeddingLocation() {
  const venueName = "Your Wedding Hotel";
  const address = "Your wedding venue address";

  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    venueName + ", " + address
  )}&output=embed`;

  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    venueName + ", " + address
  )}`;

  return (
    <section className="wedding-location">
      <div className="location-heading">
        <span>JOIN US AT</span>
        <h2>Our Wedding Venue</h2>
        <p>We can't wait to celebrate with you.</p>
      </div>

      <div className="venue-card">
        <img
          src={hotelImage}
          alt="Wedding hotel"
          className="venue-image"
        />

        <div className="venue-info">
          <h3>{venueName}</h3>
          <p>
            <MapPin size={18} />
            {address}
          </p>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="direction-button"
          >
            <Navigation size={18} />
            Get Directions
          </a>
        </div>
      </div>

      <div className="map-container">
        <iframe
          title="Wedding venue location"
          src={mapUrl}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}

export default WeddingLocation;
