import React from 'react';

const PlayButton = ({ onClick }) => {
  return (
    <div className="relative inline-block">
      {/* Ripple container */}
      <div className="absolute inset-0">
        {[...Array(3)].map((_, index) => (
          <div
            key={index}
            className="absolute inset-0"
            style={{
              border: '2px solid rgba(255, 255, 255, 0.7)',
              borderRadius: '50%',
              animation: `ripple 2s linear ${index * 0.5}s infinite`,
              backgroundColor: 'transparent',
              WebkitBackfaceVisibility: 'hidden',
              backfaceVisibility: 'hidden',
              WebkitTransform: 'translateZ(0)',
              transform: 'translateZ(0)',
              mixBlendMode: 'normal'
            }}
          />
        ))}
      </div>

      {/* Main button */}
      <button
        onClick={onClick}
        className="w-[100px] h-[100px] md:w-[120px] md:h-[120px] pl-[8px] bg-[rgba(80,80,80,0.6)] rounded-full flex items-center justify-center cursor-pointer hover:scale-105 transition-transform duration-300 relative z-10 border-none outline-none"
      >
        <svg width="60" height="70" viewBox="0 0 60 70" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M10 10 Q10 5 15 8 L50 32 Q55 35 50 38 L15 62 Q10 65 10 60 Z"
            fill="rgba(255,255,255,0.7)"
          />
        </svg>
      </button>

      <style jsx>{`
        @keyframes ripple {
          0% {
            transform: scale(0.8) translateZ(0);
            opacity: 0.6;
          }
          100% {
            transform: scale(1.2) translateZ(0);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default PlayButton; 