import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

const statusMessages = [
  "DECRYPTING DATABASE...",
  "COMPILING INTERACTIVE ASSETS...",
  "ESTABLISHING SECURE PROTOCOLS...",
  "BOOTING AI ENVIRONMENT...",
  "WELCOME TO NOORULLA PORTFOLIO"
];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState(statusMessages[0]);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Lock scroll during loading
    document.body.classList.add('scroll-lock');

    const duration = 2000; // Total load time (2s)
    const intervalTime = 30;
    const steps = duration / intervalTime;
    const increment = 100 / steps;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setIsDone(true);
          setTimeout(() => {
            document.body.classList.remove('scroll-lock');
            onComplete();
          }, 600); // Allow fadeout transition
          return 100;
        }
        
        // Update status messages based on progress
        const messageIndex = Math.floor((next / 100) * statusMessages.length);
        if (statusMessages[messageIndex] && statusMessages[messageIndex] !== statusText) {
          setStatusText(statusMessages[messageIndex]);
        }

        return next;
      });
    }, intervalTime);

    return () => {
      clearInterval(timer);
      document.body.classList.remove('scroll-lock');
    };
  }, [onComplete, statusText]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: '#030014',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-mono)'
          }}
        >
          {/* Subtle glowing backgrounds */}
          <div
            style={{
              position: 'absolute',
              width: '400px',
              height: '400px',
              background: 'radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, transparent 70%)',
              filter: 'blur(50px)',
              pointerEvents: 'none'
            }}
          />

          <div style={{ zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', width: '90%', maxWidth: '400px' }}>
            {/* Terminal styling title */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              style={{
                color: '#fff',
                fontSize: '1rem',
                fontWeight: 600,
                letterSpacing: '0.15em',
                textAlign: 'center',
                textTransform: 'uppercase'
              }}
            >
              System.Init()
            </motion.div>

            {/* Large progress number */}
            <div
              style={{
                fontSize: '4rem',
                fontWeight: 800,
                background: 'linear-gradient(135deg, #06b6d4 0%, #a855f7 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                lineHeight: 1
              }}
            >
              {Math.round(progress)}%
            </div>

            {/* Progress line */}
            <div
              style={{
                width: '100%',
                height: '4px',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderRadius: '2px',
                overflow: 'hidden',
                position: 'relative'
              }}
            >
              <motion.div
                style={{
                  height: '100%',
                  background: 'linear-gradient(90deg, #06b6d4, #a855f7)',
                  width: `${progress}%`
                }}
              />
            </div>

            {/* Status message */}
            <div
              style={{
                fontSize: '0.75rem',
                color: 'var(--text-secondary)',
                letterSpacing: '0.1em',
                height: '1.5em',
                textAlign: 'center',
                width: '100%'
              }}
            >
              {statusText}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
