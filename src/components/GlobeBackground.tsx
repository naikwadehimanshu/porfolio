import React from 'react';
import { motion } from 'framer-motion';

const GlobeBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none flex items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="relative w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] md:w-[700px] md:h-[700px] lg:w-[900px] lg:h-[900px]"
      >
        <svg
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* High Visibility Pure White Lines */}
          <circle 
            cx="100" 
            cy="100" 
            r="98" 
            stroke="white" 
            strokeWidth="1.5" 
          />
          
          {[...Array(8)].map((_, i) => (
            <ellipse
              key={`v-${i}`}
              cx="100"
              cy="100"
              rx={98 * Math.cos((i * Math.PI) / 8)}
              ry="98"
              stroke="white"
              strokeWidth="1.2"
            />
          ))}

          {[...Array(8)].map((_, i) => {
            const y = 100 + 80 * Math.sin(((i - 3.5) * Math.PI) / 8);
            const r = Math.sqrt(98 * 98 - (y - 100) * (y - 100));
            return (
              <ellipse
                key={`h-${i}`}
                cx="100"
                cy={y}
                rx={r}
                ry={r * 0.25}
                stroke="white"
                strokeWidth="1.2"
              />
            );
          })}
        </svg>
      </motion.div>
    </div>
  );
};

export default GlobeBackground;
