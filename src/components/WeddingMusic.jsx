
import React, { useEffect, useRef } from "react";
import weddingSong from "../assets/wedding.mp3";
import "./WeddingMusic.css";

export default function WeddingMusic({ play }) {
  const audioRef = useRef(null);

  useEffect(() => {
    if (play && audioRef.current) {
      audioRef.current.play().catch((error) => {
        console.log("Music playback failed:", error);
      });
    }
  }, [play]);

  return (
    <div className="wedding-music-player">
      <h3>OUR WEDDING SONG ♥</h3>

      <audio
        ref={audioRef}
        controls
        loop
        preload="auto"
        src={weddingSong}
        style={{ width: "100%" }}
      />
    </div>
  );
}
