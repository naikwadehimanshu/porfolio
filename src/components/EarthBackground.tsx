import React from 'react';
import { motion } from 'framer-motion';

const EarthBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none flex items-center justify-center opacity-40">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="relative w-[200px] h-[200px] md:w-[300px] md:h-[300px]"
      >
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full text-white"
        >
          {/* Earth Circle Outline */}
          <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="0.5" />
          
          {/* Simplified Earth Continents (SVG paths) */}
          <path
            d="M30,40 Q35,35 45,38 T60,35 T75,45 T70,60 T55,65 T40,60 T30,40 Z"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeLinecap="round"
          />
          <path
            d="M20,55 Q25,65 35,70 T50,75 T65,70 T75,60 T70,50"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeLinecap="round"
          />
          <path
            d="M40,20 Q50,15 60,20 T70,25 T75,35"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeLinecap="round"
          />
          
          {/* Grid lines to give it depth */}
          <ellipse cx="50" cy="50" rx="48" ry="15" stroke="currentColor" strokeWidth="0.3" strokeOpacity="0.3" />
          <ellipse cx="50" cy="50" rx="15" ry="48" stroke="currentColor" strokeWidth="0.3" strokeOpacity="0.3" />
        </svg>
      </motion.div>
    </div>
  );
};

export default EarthBackground;
