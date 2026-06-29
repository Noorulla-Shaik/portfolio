import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const CertificationCard: React.FC<{ cert: typeof portfolioData.certifications[0] }> = ({ cert }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="glass-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        padding: 0,
        overflow: 'hidden'
      }}
    >
      {/* Visual credential thumbnail */}
      <div
        style={{
          width: '100%',
          height: '220px',
          position: 'relative',
          backgroundColor: 'rgba(147, 51, 234, 0.03)',
          overflow: 'hidden',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {/* Skeleton Shimmer */}
        {!imageLoaded && !imageError && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: '#ffffff',
              backgroundSize: '200% 100%',
              animation: 'shimmer 1.5s infinite'
            }}
          />
        )}

        {/* Fallback graphical layout */}
        {imageError ? (
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.08), rgba(6, 182, 212, 0.08))',
              color: 'var(--text-secondary)'
            }}
          >
            <Award size={36} style={{ color: 'var(--accent-purple)' }} />
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)', textAlign: 'center', padding: '0 12px' }}>
              {cert.title}
            </span>
          </div>
        ) : (
          <img
            src={cert.imageUrl}
            alt={cert.title}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              backgroundColor: '#ffffff',
              padding: '8px',
              opacity: imageLoaded ? 1 : 0,
              transition: 'opacity 0.4s ease'
              }
            }
          />
        )}
      </div>

      {/* Description Content */}
      <div
        style={{
          padding: '20px',
          display: 'flex',
          flexDirection: 'column',
          flexGrow: 1,
          gap: '12px'
        }}
      >
        <div>
          <div
            style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              color: 'var(--accent-cyan)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '4px'
            }}
          >
            {cert.organization}
          </div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, lineHeight: 1.4, color: 'var(--text-primary)' }}>
            {cert.title}
          </h3>
        </div>

        <div
          style={{
            fontSize: '0.8rem',
            color: 'var(--text-secondary)',
            fontWeight: 500,
            marginTop: 'auto'
          }}
        >
          Issued: {cert.date}
        </div>

        {cert.credentialUrl && (
          <a
            href={cert.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
            style={{
              width: '100%',
              padding: '6px 12px',
              fontSize: '0.8rem',
              borderRadius: '6px',
              justifyContent: 'center',
              marginTop: '4px'
            }}
          >
            Verify Credential <ExternalLink size={12} />
          </a>
        )}
      </div>
    </motion.div>
  );
};

export const Certifications: React.FC = () => {
  const { certifications } = portfolioData;

  return (
    <section id="certifications" style={{ position: 'relative' }}>
      <div className="container">
        {/* Title */}
        <div className="section-title-container">
          <h2 className="section-title">
            Certifications & <span>Achievements</span>
          </h2>
          <p className="section-subtitle">
            A directory of my verified professional milestones, course completions, and cloud badges.
          </p>
        </div>

        {/* Grid Container */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '24px',
            marginTop: '20px'
          }}
          className="certifications-grid"
        >
          {certifications.map((cert, idx) => (
            <CertificationCard key={idx} cert={cert} />
          ))}
        </div>
      </div>
    </section>
  );
};
