"use client";

import React from "react";

export default function BreathBloom() {
  return (
    <div className="breath-bloom-bg" aria-hidden="true">
      <div className="breath-bloom-glow" />
      {Array.from({ length: 6 }, (_, index) => (
        <div
          key={index}
          className="breath-bloom-petal"
          style={{ "--petal-angle": `${30 + index * 60}deg` } as React.CSSProperties}
        />
      ))}
      <style>{`
        .breath-bloom-bg {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
          z-index: 0;
          background: #f7f7f4;
        }

        .breath-bloom-glow {
          position: absolute;
          left: 50%;
          top: 48%;
          width: 44%;
          aspect-ratio: 1;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255, 74, 53, 0.14), transparent 68%);
          animation: breathBloomGlow 8s ease-in-out infinite;
        }

        .breath-bloom-petal {
          --petal-size: clamp(90px, 13vw, 180px);
          position: absolute;
          left: 50%;
          top: 48%;
          width: var(--petal-size);
          height: var(--petal-size);
          margin: calc(var(--petal-size) * -0.5);
          border-radius: 50%;
          background:
            radial-gradient(circle at 50% 0%, rgba(255,255,255,0.94), rgba(255,220,213,0.88) 45%, rgba(255,74,53,0.38) 78%, rgba(255,255,255,0.12));
          box-shadow: 0 0 38px rgba(255, 74, 53, 0.08);
          mix-blend-mode: multiply;
          opacity: 0.52;
          transform-origin: center;
          animation: breathBloomPetal 8s ease-in-out infinite;
        }

        @keyframes breathBloomPetal {
          0%, 100% {
            transform: rotate(var(--petal-angle)) translateY(-5.5rem) scale(1.05) rotate(17deg);
          }
          50% {
            transform: rotate(var(--petal-angle)) translateY(-12rem) scale(2.15) rotate(17deg);
          }
        }

        @keyframes breathBloomGlow {
          0%, 100% { transform: translate(-50%, -50%) scale(0.9); opacity: 0.72; }
          50% { transform: translate(-50%, -50%) scale(1.18); opacity: 1; }
        }

        @media (prefers-reduced-motion: reduce) {
          .breath-bloom-petal,
          .breath-bloom-glow {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
