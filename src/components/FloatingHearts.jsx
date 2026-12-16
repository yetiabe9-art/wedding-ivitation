
import React from "react";
import "./FloatingHearts.css";

const hearts = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 13) % 100}%`,
  delay: `${(i * 1.7) % 15}s`,
  duration: `${10 + (i % 7) * 2}s`,
  size: `${12 + (i % 5) * 6}px`,
}));

export default function FloatingHearts() {
  return (
    <div className="floating-hearts" aria-hidden="true">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="floating-heart"
          style={{
            left: heart.left,
            animationDelay: heart.delay,
            animationDuration: heart.duration,
            fontSize: heart.size,
          }}
        >
          ♥
        </span>
      ))}
    </div>
  );
}
