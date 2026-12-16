
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, X, Camera } from "lucide-react";

import Photo from "../assets/vacation.jpg";
import Photo1 from "../assets/vacation2.jpg";
import Photo3 from "../assets/vacation3.jpg";
import All from "../assets/all.png";

import "./LoveStory.css";


const chapters = [
  {
    year: "2017",
    title: "The First Meeting",
    subtitle: "Where our forever began",
    description:
      "Every beautiful love story has a beginning. Ours started with two people who never knew that one meeting would change their lives forever.",
    image: Photo,
  },
  {
    year: "2018",
    title: "Getting to Know Each Other",
    subtitle: "From strangers to something special",
    description:
      "Little conversations became long talks. Smiles became unforgettable memories, and slowly, something beautiful started to grow.",
    image:Photo1,
  },
  {
    year: "2019 – 2021",
    title: "Beautiful Memories",
    subtitle: "Every moment became a treasure",
    description:
      "Together, we discovered new places, shared laughter, and created memories that we will carry in our hearts forever.",
    image: Photo3,
  },
//   {
//     year: "2022 – 2024",
//     title: "Growing Together",
//     subtitle: "A love that keeps getting stronger",
//     description:
//       "Through every season of life, we learned, grew, encouraged one another, and continued choosing each other.",
//     image: "/images/story/growing-together.jpg",
//   },
//   {
//     year: "2025 – 2026",
//     title: "A Promise of Forever",
//     subtitle: "The beginning of our next chapter",
//     description:
//       "After ten beautiful years, we are ready to turn our dreams into reality and make a promise that will last a lifetime.",
//     image: "/images/story/engagement.jpg",
//   },
  {
    year: "2027",
    title: "Forever Begins",
    subtitle: "Our happily ever after",
    description:
      "Ten years behind us, a lifetime ahead of us. Today, we begin our most beautiful adventure yet: marriage.",
    image:Photo3,
  },
];

const galleryImages = [
  // {
  //   src: All,
  //   caption: "story",
  // },
//   {
//     src: {Photo1},
//     caption: "Our favorite memories",
//   },
//   {
//     src: {Photo3},
//     caption: "Adventures together",
//   },
//   {
//     src: "/images/gallery/photo4.jpg",
//     caption: "Little moments, big memories",
//   },
//   {
//     src: "/images/gallery/photo5.jpg",
//     caption: "Growing together",
//   },
//   {
//     src: "/images/gallery/photo6.jpg",
//     caption: "Forever and always",
//   },
];

export default function LoveStory() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="love-story">

      {/* INTRO */}
      <motion.div
        className="story-intro"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
      >
        {/* <span className="story-small-heading">
          TEN YEARS OF LOVE
        </span>

        <Heart className="story-heart" />

        <h1>Our Love Story</h1>

        <p className="story-intro-text">
          Ten years of memories, laughter, adventures, and endless love.
          This is the story of two hearts that found their way to each other.
        </p> */}

        <span className="story-date">2017 — 2027</span>
      </motion.div>

      {/* TIMELINE */}
      <div className="story-timeline">
        {chapters.map((chapter, index) => (
          <motion.div
            className={`story-item ${
              index % 2 === 0 ? "story-left" : "story-right"
            }`}
            key={chapter.title}
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            <div className="story-content">
              <span className="story-year">{chapter.year}</span>

              <h2>{chapter.title}</h2>

              <h4>{chapter.subtitle}</h4>

              <p>{chapter.description}</p>

              <Heart className="chapter-heart" />
            </div>

            <div className="story-dot">
              <Heart size={17} />
            </div>

            <div className="story-image-wrapper">
              <img
                src={chapter.image}
                alt={chapter.title}
                className="story-image"
                loading="lazy"
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* GALLERY */}
      <div className="memory-gallery">

        <motion.div
          className="gallery-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* <Camera size={25} />
          <span>OUR MEMORIES</span>
          <h2>A Thousand Little Moments</h2>
          <p>
            Every picture holds a memory. Every memory tells a story.
          </p> */}
        </motion.div>

        <div className="gallery-grid">
          {galleryImages.map((photo, index) => (
            <motion.div
              className={`gallery-card gallery-card-${index + 1}`}
              key={photo.src}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              onClick={() => setSelectedImage(photo)}
            >
              <img src={photo.src} alt={photo.caption} loading="lazy" />
              <div className="gallery-caption">
                <span>{photo.caption}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* FINAL MESSAGE */}
      <motion.div
        className="story-ending"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <Heart size={30} />
        {/* <h2>And the best is yet to come...</h2>
        <p>
          Ten years of loving you, and forever to go.
        </p>
        <span>With love, forever and always.</span> */}
      </motion.div>

      {/* IMAGE LIGHTBOX */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="story-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="lightbox-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image"
            >
              <X size={28} />
            </button>

            <motion.div
              className="lightbox-content"
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={selectedImage.src} alt={selectedImage.caption} />
              <p>{selectedImage.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
