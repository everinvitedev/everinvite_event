// import React, { memo, useEffect } from 'react';
// import confetti from 'canvas-confetti';

// const ConfettiWrapper: React.FC = () => {
//   useEffect(() => {
//     // Trigger confetti animation once
//     confetti({
//       particleCount: 100,
//       spread: 70,
//       origin: { y: 0.6 },
//     });
//   }, []); // Empty dependency array to run once on mount

//   return null; // No visible UI, just triggers confetti
// };

// export default memo(ConfettiWrapper);


import React, { memo, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

const ConfettiWrapper: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (canvasRef.current) {
      // Create a confetti instance targeting the specific canvas
      const myConfetti = confetti.create(canvasRef.current, {
        resize: true,
        useWorker: true, // Keep worker for better performance
      });

      // Trigger confetti animation
      myConfetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });

      // ❌ Don't manually clear the canvas (OffscreenCanvas issue)
    }
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
};

export default memo(ConfettiWrapper);
