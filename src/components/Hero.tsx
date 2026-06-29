import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTextScramble } from '../hooks/useTextScramble';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export const Hero: React.FC = () => {
  const { profile } = portfolioData;
  const { displayText, triggerScramble } = useTextScramble(profile.name);
  const [roleIndex, setRoleIndex] = useState(0);

  // Rotate roles every 3 seconds
  useEffect(() => {
    const roleTimer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.titles.length);
    }, 3000);
    return () => clearInterval(roleTimer);
  }, [profile.titles.length]);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        paddingTop: window.innerWidth < 768 ? '100px' : '80px',
        paddingLeft: '20px',
        paddingRight: '20px',
        overflow: 'hidden'
      }}
    >
      {/* Background glow layers specific to Hero */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '50vw',
          height: '50vw',
          background: 'radial-gradient(circle, var(--accent-purple-glow) 0%, transparent 60%)',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />

      <div
        className="container"
        style={{
          zIndex: 1,
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px',
          width: '100%',
          maxWidth: '850px',
          padding: '0 16px',
        }}
      >
        {/* Intro Tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: '20px',
            padding: '6px 18px',
            fontSize: '0.85rem',
            fontWeight: 500,
            letterSpacing: '0.05em',
            color: 'var(--accent-cyan)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <span style={{ display: 'inline-block', width: '6px', height: '6px', backgroundColor: 'var(--accent-cyan)', borderRadius: '50%' }} />
          👋 NICE TO MEET YOU, I'M
        </motion.div>

        {/* Scrambled Name */}
        <h1
          onMouseEnter={triggerScramble}
          className="font-scramble"
          style={{
            fontSize: 'clamp(2rem, 8vw, 4.5rem)',
            textAlign: 'center',
            wordBreak: 'break-word',
            lineHeight: 1.1,
            fontWeight: 800,
            cursor: 'pointer',
            minHeight: '2.4em',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexWrap: 'wrap',
            maxWidth: '900px',
            color: 'var(--text-primary)',
            userSelect: 'none'
          }}
        >
          <span>{displayText}</span>
          <span className="terminal-cursor" />
        </h1>

        {/* Role Subtitle */}
        <div style={{ height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={roleIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              style={{
                fontSize: 'calc(1.1rem + 0.5vw)',
                fontWeight: 600,
                color: 'var(--text-secondary)',
                letterSpacing: '0.02em',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}
            >
              <span>{profile.titles[roleIndex]}</span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mini Bio preview */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          style={{
            color: 'var(--text-secondary)',
            fontSize: 'clamp(0.95rem, 3vw, 1.1rem)',
            padding: '0 10px',
            lineHeight: 1.6,
            maxWidth: '600px',
            margin: '8px 0 16px'
          }}
        >
          {profile.bio}
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          style={{
            display: 'flex',
            flexDirection: window.innerWidth < 768 ? 'column' : 'row',
            gap: '16px',
            width: '100%',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <button onClick={() => handleScrollTo('projects')} className="btn btn-primary">
            View Projects <ArrowRight size={18} />
          </button>
          <button onClick={() => handleScrollTo('contact')} className="btn btn-secondary">
            Contact Me <MessageSquare size={18} />
          </button>
        </motion.div>
      </div>

      {/* Down arrow link indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        onClick={() => handleScrollTo('about')}
        style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          cursor: 'pointer',
          color: 'var(--text-secondary)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          fontSize: '0.75rem',
          letterSpacing: '0.1em'
        }}
      >
        SCROLL DOWN
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <polyline points="19 12 12 19 5 12"></polyline>
        </svg>
      </motion.div>
    </section>
  );
};
