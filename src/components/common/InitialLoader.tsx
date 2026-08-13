import { FC, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface InitialLoaderProps {
  onComplete: () => void;
}

const InitialLoader: FC<InitialLoaderProps> = ({ onComplete }) => {
  const prefersReducedMotion = useReducedMotion();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Auto-complete after animation duration
    const timer = setTimeout(() => {
      onComplete();
    }, 1800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!isClient) return null;

  if (prefersReducedMotion) {
    useEffect(() => {
      onComplete();
    }, [onComplete]);
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.5, delay: 1.3, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-brand-background pointer-events-none"
    >
      <div className="flex flex-col items-center">
        {/* Animated Icon Mark */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 10 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-primary text-white shadow-lg overflow-hidden mb-4"
        >
          <svg 
            viewBox="0 0 40 40" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="w-10 h-10"
          >
            <motion.path 
              d="M8 32 L16 16 L24 16 L32 32" 
              stroke="currentColor" 
              strokeWidth="3" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeInOut" }}
            />
            <motion.path 
              d="M12 24 L28 24" 
              stroke="currentColor" 
              strokeWidth="3" 
              strokeLinecap="round" 
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.6, ease: "easeInOut" }}
            />
            <motion.path 
              d="M20 8 L20 12" 
              stroke="currentColor" 
              strokeWidth="3" 
              strokeLinecap="round" 
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.8, ease: "easeInOut" }}
            />
          </svg>
        </motion.div>

        {/* Text Fade In */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5, ease: "easeOut" }}
          className="text-center"
        >
          <h1 className="text-3xl font-bold text-brand-primary tracking-tight mb-1">
            CivicSetu
          </h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.8 }}
            className="text-sm font-medium text-brand-text-secondary"
          >
            Digital Civic Infrastructure for Tadepalligudem
          </motion.p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default InitialLoader;
