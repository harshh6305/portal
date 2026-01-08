import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CustomCursor = () => {
  
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

 
  const springConfig = { damping: 20, stiffness: 150, mass: 0.5 };
  
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
     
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
      {}
      {}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-primary-600 rounded-full pointer-events-none z-[9999]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%', 
          translateY: '-50%'
        }}
      />

      {}
      {}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 border border-primary-400 rounded-full pointer-events-none z-[9998]"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%', 
          translateY: '-50%'
        }}
      />
    </>
  );
};

export default CustomCursor;