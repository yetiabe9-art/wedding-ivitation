
import React, { useState, useEffect, useRef } from "react";
import "./PhotoGallery.css";

import photo1 from "../assets/picture 1.jpg";
import photo2 from "../assets/picture 2.jpg";
import photo3 from "../assets/picture 3.jpg";
import photo4 from "../assets/picture 4.jpg";
import photo5 from "../assets/picture 5.jpg";

const photos = [photo1, photo2, photo3, photo4, photo5];

export default function PhotoGallery() {
  const [current, setCurrent] = useState(0);
  const [loadedImages, setLoadedImages] = useState({});
  const [failedImages, setFailedImages] = useState({});

  const touchStartX = useRef(0);
  const total = photos.length;

  const changeSlide = (direction) => {
    setCurrent((prev) => (prev + direction + total) % total);
  };

  const getPosition = (index) => {
    const position = (index - current + total) % total;

    if (position === 0) return "active";
    if (position === 1) return "next";
    if (position === total - 1) return "prev";
    if (position === 2) return "far-next";
    if (position === total - 2) return "far-prev";

    return "hidden";
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "ArrowRight") {
        setCurrent((prev) => (prev + 1) % total);
      }

      if (event.key === "ArrowLeft") {
        setCurrent((prev) => (prev - 1 + total) % total);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [total]);

  // Touch navigation
  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    const touchEndX = event.changedTouches[0].clientX;
    const distance = touchStartX.current - touchEndX;

    if (distance > 50) changeSlide(1);
    if (distance < -50) changeSlide(-1);
  };

  return (
    <section className="wedding-gallery">

      <div className="gallery-heading">
        <span className="gallery-subtitle">
          OUR BEAUTIFUL MEMORIES
        </span>

        <h2 className="gallery-title">
          Photo Gallery
        </h2>

        <div className="gallery-divider">
          <span>♥</span>
        </div>
      </div>

      <div
        className="gallery-carousel"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >

        {photos.map((photo, index) => {
          const position = getPosition(index);

          return (
            <div
              key={index}
              className={`gallery-slide ${position}`}
              onClick={() => {
                if (position === "next") changeSlide(1);
                if (position === "prev") changeSlide(-1);
                if (position === "far-next") changeSlide(2);
                if (position === "far-prev") changeSlide(-2);
              }}
            >

              <div className="gallery-photo-frame">

                {!loadedImages[index] && (
                  <div className="gallery-loading">
                    {failedImages[index]
                      ? "Photo could not load"
                      : "Loading photo..."}
                  </div>
                )}

                <img
                  src={photo}
                  alt={`Wedding memory ${index + 1}`}
                  onLoad={() => {
                    setLoadedImages((prev) => ({
                      ...prev,
                      [index]: true,
                    }));
                  }}
                  onError={() => {
                    setFailedImages((prev) => ({
                      ...prev,
                      [index]: true,
                    }));

                    console.error("Could not load:", photo);
                  }}
                />

              </div>
            </div>
          );
        })}

        <button
          className="gallery-arrow gallery-prev"
          onClick={() => changeSlide(-1)}
          aria-label="Previous photo"
        >
          &#10094;
        </button>

        <button
          className="gallery-arrow gallery-next"
          onClick={() => changeSlide(1)}
          aria-label="Next photo"
        >
          &#10095;
        </button>

      </div>

      <div className="gallery-counter">
        <span>{String(current + 1).padStart(2, "0")}</span>
        <span className="counter-line"></span>
        <span>{String(total).padStart(2, "0")}</span>
      </div>

      <p className="gallery-caption">
        Every picture tells a beautiful story
      </p>

    </section>
  );
}
