import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CustomCursor = () => {
  // 1. Setup Motion Values to track mouse position
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // 2. Setup Spring Physics for the "Big" cursor (This makes it smooth/laggy)
  // stiffness: lower = looser/slower, damping: higher = less bouncy
  const springConfig = { damping: 20, stiffness: 150, mass: 0.5 };
  
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      // Update the motion values with raw mouse coordinates
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', moveCursor);
    return () => {
      window.removeEventListener('mousemove', moveCursor);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      {/* --- SMALL CURSOR (Instant Movement) --- */}
      {/* We use raw mouseX/Y here so the dot stays exactly under the mouse tip */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-primary-600 rounded-full pointer-events-none z-[9999]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%', // Centers the dot
          translateY: '-50%'
        }}
      />

      {/* --- BIG CURSOR (Smooth/Laggy Movement) --- */}
      {/* We use smoothX/Y here to create the trailing effect */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 border border-primary-400 rounded-full pointer-events-none z-[9998]"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%', // Centers the circle
          translateY: '-50%'
        }}
      />
    </>
  );
};

export default CustomCursor;