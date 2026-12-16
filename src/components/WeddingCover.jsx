import React, { useState } from 'react';
import flowerImage from "../assets/flower3.jpg";
import './WeddingCover.css';

const WeddingCover = ({ onOpen, onStartMusic }) => {
  const [isOpening, setIsOpening] = useState(false);
  const [burstHearts, setBurstHearts] = useState([]);

  const handleOpenClick = (e) => {
    if (isOpening) return;

    // 1. Trigger music immediately on user tap so browsers allow autoplay
    if (onStartMusic) onStartMusic();

    // 2. Get button center position so hearts burst outward from where you tapped/clicked
    const rect = e.currentTarget.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;

    // 3. Generate 45 luxury gold & glass hearts bursting across the entire page
    const newHearts = Array.from({ length: 45 }, (_, i) => {
      const angle = Math.random() * Math.PI * 2;
      const distance =
        120 + Math.random() * Math.max(window.innerWidth, window.innerHeight) * 0.75;

      return {
        id: i,
        startX: originX,
        startY: originY,
        tx: Math.cos(angle) * distance,
        ty: Math.sin(angle) * distance - 60,
        size: 20 + Math.random() * 34,
        rotate: (Math.random() - 0.5) * 140,
        delay: Math.random() * 0.18,
        duration: 1.1 + Math.random() * 0.6,
        isGoldSolid: i % 3 === 0,
      };
    });

    setBurstHearts(newHearts);
    setIsOpening(true);

    // 4. Wait 1.5s so the burst completes before opening the next page
    setTimeout(() => {
      if (onOpen) onOpen();
    }, 1500);
  };

  // Ambient floating hearts configuration
  const hearts = [
    { id: 1, left: '8%', top: '20%', size: 32, delay: '0s', duration: '7s' },
    { id: 2, left: '14%', top: '65%', size: 22, delay: '2s', duration: '9s' },
    { id: 3, left: '10%', top: '82%', size: 44, delay: '1s', duration: '8s' },
    { id: 4, left: '84%', top: '18%', size: 42, delay: '1.5s', duration: '8.5s' },
    { id: 5, left: '90%', top: '42%', size: 48, delay: '0.5s', duration: '9.5s' },
    { id: 6, left: '82%', top: '62%', size: 24, delay: '3s', duration: '7.5s' },
    { id: 7, left: '88%', top: '80%', size: 38, delay: '2.2s', duration: '8s' },
  ];

  return (
    <div className={`wedding-cover-container ${isOpening ? 'fade-out' : ''}`}>
      {/* Full-Screen Heart Burst Layer on Button Click */}
      {burstHearts.length > 0 && (
        <div className="heart-burst-layer">
          {burstHearts.map((heart) => (
            <div
              key={heart.id}
              className="burst-heart"
              style={{
                left: `${heart.startX}px`,
                top: `${heart.startY}px`,
                width: `${heart.size}px`,
                height: `${heart.size}px`,
                '--tx': `${heart.tx}px`,
                '--ty': `${heart.ty}px`,
                '--rot': `${heart.rotate}deg`,
                animationDelay: `${heart.delay}s`,
                animationDuration: `${heart.duration}s`,
              }}
            >
              <HeartSVG id={`burst-${heart.id}`} solidGold={heart.isGoldSolid} />
            </div>
          ))}
        </div>
      )}

      {/* Ambient Gold Dust & Floating Hearts */}
      <div className="ambient-particles">
        <div className="gold-glow glow-left"></div>
        <div className="gold-glow glow-right"></div>

        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="floating-heart"
            style={{
              left: heart.left,
              top: heart.top,
              width: `${heart.size}px`,
              height: `${heart.size}px`,
              animationDelay: heart.delay,
              animationDuration: heart.duration,
            }}
          >
            <HeartSVG id={`ambient-${heart.id}`} solidGold={false} />
          </div>
        ))}
      </div>

      {/* Main Luxury Invitation Card */}
      <div className="luxury-card">
        <div className="gold-border-outer">
          <div className="gold-border-inner">
            {/* Ornate Corner Flourishes */}
            <CornerFlourish className="corner top-left" />
            <CornerFlourish className="corner top-right" />
            <CornerFlourish className="corner bottom-left" />
            <CornerFlourish className="corner bottom-right" />

            {/* Natural Watercolor Floral Arrangements */}
            <img
              src={flowerImage}
              alt="Burgundy and cream floral bouquet"
              className="floral-side floral-left"
            />
            <img
              src={flowerImage}
              alt="Burgundy and cream floral bouquet"
              className="floral-side floral-right"
            />

            {/* Card Content */}
            <div className="card-content">
              {/* Ornate Crowned Monogram Crest */}
              <div className="crest-wrapper">
                <svg className="crest-svg" viewBox="0 0 160 140" fill="none">
                  <defs>
                    <linearGradient id="foilGold" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#E6C674" />
                      <stop offset="45%" stopColor="#B88A36" />
                      <stop offset="75%" stopColor="#F3DC99" />
                      <stop offset="100%" stopColor="#94681E" />
                    </linearGradient>
                  </defs>
                  {/* Royal Crown */}
                  <path
                    d="M64 26 L68 13 L75 21 L80 9 L85 21 L92 13 L96 26 Z"
                    fill="url(#foilGold)"
                  />
                  <rect x="63" y="28" width="34" height="3" rx="1.5" fill="url(#foilGold)" />
                  {/* Double Crest Rings */}
                  <circle cx="80" cy="76" r="35" stroke="url(#foilGold)" strokeWidth="1.8" />
                  <circle
                    cx="80"
                    cy="76"
                    r="30"
                    stroke="url(#foilGold)"
                    strokeWidth="1"
                    strokeDasharray="3 2"
                  />
                  {/* Ornate Baroque Side Scrolls */}
                  <path
                    d="M44 52 C26 52, 24 72, 38 78 C24 84, 28 104, 46 100"
                    stroke="url(#foilGold)"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M116 52 C134 52, 136 72, 122 78 C136 84, 132 104, 114 100"
                    stroke="url(#foilGold)"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  {/* Bottom Crest Flourish */}
                  <path
                    d="M58 112 C68 122, 92 122, 102 112 M72 118 L80 126 L88 118"
                    stroke="url(#foilGold)"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="monogram-letters">
                  <span className="letter-y">Y</span>
                  <span className="letter-amp">&amp;</span>
                  <span className="letter-m">M</span>
                </div>
              </div>

              {/* Couple Names */}
              <h1 className="couple-names">
                <span>Yani</span>
                <span className="name-ampersand">&amp;</span>
                <span>Marsilas</span>
              </h1>

              {/* Ornate Gold Divider */}
              <div className="gold-divider">
                <span className="line"></span>
                <span className="flourish-center">❧ ✦ ❧</span>
                <span className="line"></span>
              </div>

              {/* Date & Subtitle */}
              <p className="wedding-date">January 21, 2027</p>
              <p className="invite-subtext">Cordially Invites</p>

              {/* Luxury Velvet & Gold Button */}
              <button className="open-btn" onClick={handleOpenClick}>
                <span>Open</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* Reusable Luxury Glass & Gold Heart SVG */
const HeartSVG = ({ id, solidGold }) => (
  <svg viewBox="0 0 32 32" fill="none" style={{ width: '100%', height: '100%' }}>
    <defs>
      <linearGradient id={`goldRim-${id}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFF6D1" />
        <stop offset="50%" stopColor="#D4AF37" />
        <stop offset="100%" stopColor="#8C6218" />
      </linearGradient>
      <radialGradient id={`glassFill-${id}`} cx="35%" cy="30%" r="70%">
        {solidGold ? (
          <>
            <stop offset="0%" stopColor="#FFF5CC" />
            <stop offset="55%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#94681E" />
          </>
        ) : (
          <>
            <stop offset="0%" stopColor="rgba(255, 240, 220, 0.7)" />
            <stop offset="60%" stopColor="rgba(165, 35, 52, 0.45)" />
            <stop offset="100%" stopColor="rgba(85, 10, 22, 0.7)" />
          </>
        )}
      </radialGradient>
    </defs>
    <path
      d="M16 28.5C16 28.5 3 20.2 3 11.2C3 6.8 6.5 3.5 10.5 3.5C13.1 3.5 15.1 4.9 16 6.8C16.9 4.9 18.9 3.5 21.5 3.5C25.5 3.5 29 6.8 29 11.2C29 20.2 16 28.5 16 28.5Z"
      fill={`url(#glassFill-${id})`}
      stroke={`url(#goldRim-${id})`}
      strokeWidth="1.5"
    />
  </svg>
);

/* Ornate Baroque Corner Flourish SVG */
const CornerFlourish = ({ className }) => (
  <svg className={className} viewBox="0 0 110 110" fill="none">
    <path
      d="M4 98 C4 42, 18 14, 98 4"
      stroke="#B88A36"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M12 82 C16 44, 38 18, 82 12"
      stroke="#C9A255"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
        <path
      d="M18 58 C22 34, 34 22, 58 18 C46 28, 34 32, 32 44 C26 42, 22 48, 18 58 Z"
      fill="#C59B43"
      fillOpacity="0.85"
    />
    <path
      d="M10 42 C22 38, 26 26, 22 14 M42 10 C38 22, 26 26, 14 22"
      stroke="#B88A36"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <circle cx="30" cy="30" r="3" fill="#9E7328" />
    <circle cx="52" cy="14" r="2.2" fill="#C59B43" />
    <circle cx="14" cy="52" r="2.2" fill="#C59B43" />
  </svg>
);

export default WeddingCover;
