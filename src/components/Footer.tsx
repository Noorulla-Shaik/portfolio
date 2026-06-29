import React from 'react';
import { Mail } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import { portfolioData } from '../data/portfolio';

export const Footer: React.FC = () => {
  const { socialLinks, profile } = portfolioData;
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        backgroundColor: 'var(--footer-bg)',
        borderTop: '1px solid var(--border-color)',
        padding: '40px 0',
        marginTop: '60px',
        position: 'relative',
        zIndex: 10
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px',
          textAlign: 'center'
        }}
      >
        {/* Social Icons list */}
        <div style={{ display: 'flex', gap: '20px' }}>
          {/* GitHub */}
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            style={{
              color: 'var(--text-secondary)',
              transition: 'var(--transition-fast)'
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-cyan)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
          >
            <Github size={20} />
          </a>

          {/* LinkedIn */}
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            style={{
              color: 'var(--text-secondary)',
              transition: 'var(--transition-fast)'
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-purple)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
          >
            <Linkedin size={20} />
          </a>

          {/* Email */}
          <a
            href={socialLinks.email}
            aria-label="Email"
            style={{
              color: 'var(--text-secondary)',
              transition: 'var(--transition-fast)'
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-cyan)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
          >
            <Mail size={20} />
          </a>
        </div>

        {/* Brand/Signature */}
        <div
          style={{
            fontWeight: 700,
            fontSize: '0.95rem',
            background: 'var(--gradient-text)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '0.05em'
          }}
        >
          {profile.name.toUpperCase()}
        </div>

        {/* Copyright info */}
        <div
          style={{
            fontSize: '0.8rem',
            color: 'var(--text-secondary)',
            letterSpacing: '0.02em'
          }}
        >
          &copy; {currentYear} Noorulla.dev. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
