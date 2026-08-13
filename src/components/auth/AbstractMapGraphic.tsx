import { motion } from 'framer-motion';

const AbstractMapGraphic = () => {
  return (
    <div className="relative w-full h-full min-h-[400px] flex items-center justify-center opacity-80 pointer-events-none">
      <svg
        viewBox="0 0 400 400"
        className="w-full max-w-lg h-auto drop-shadow-2xl"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle grid background */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <line x1="100" y1="0" x2="100" y2="400" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="200" y1="0" x2="200" y2="400" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="300" y1="0" x2="300" y2="400" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="0" y1="100" x2="400" y2="100" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="0" y1="200" x2="400" y2="200" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="0" y1="300" x2="400" y2="300" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
        </motion.g>

        {/* Path 1 */}
        <motion.path
          d="M 50 350 Q 150 250 200 200 T 350 100"
          stroke="url(#grad1)"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
        
        {/* Path 2 */}
        <motion.path
          d="M 100 50 L 150 150 L 280 180 L 320 300"
          stroke="url(#grad2)"
          strokeWidth="2"
          strokeDasharray="6 6"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 2, ease: "easeInOut", delay: 0.3 }}
        />

        {/* Nodes */}
        {[
          { cx: 50, cy: 350, delay: 1.2 },
          { cx: 200, cy: 200, delay: 1.4 },
          { cx: 350, cy: 100, delay: 1.6 },
          { cx: 100, cy: 50, delay: 1.5 },
          { cx: 150, cy: 150, delay: 1.7 },
          { cx: 280, cy: 180, delay: 1.8 },
          { cx: 320, cy: 300, delay: 1.9 },
        ].map((node, i) => (
          <motion.circle
            key={i}
            cx={node.cx}
            cy={node.cy}
            r="4"
            fill="#14B8A6"
            className="drop-shadow-[0_0_8px_rgba(20,184,166,0.8)]"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20, delay: node.delay }}
          />
        ))}

        {/* Pulse rings on key nodes */}
        <motion.circle
          cx="200"
          cy="200"
          r="12"
          stroke="#14B8A6"
          strokeWidth="1"
          fill="none"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 2, opacity: [0, 0.5, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 2 }}
        />
        <motion.circle
          cx="350"
          cy="100"
          r="8"
          stroke="#087F8C"
          strokeWidth="1"
          fill="none"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 2, opacity: [0, 0.4, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: 2.5 }}
        />

        <defs>
          <linearGradient id="grad1" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#087F8C" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#14B8A6" />
          </linearGradient>
          <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#14B8A6" stopOpacity="0.6" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export default AbstractMapGraphic;
