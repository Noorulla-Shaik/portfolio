import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Target, Heart, FileText, Download } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export const About: React.FC = () => {
  const { profile } = portfolioData;

  return (
    <section id="about" style={{ position: 'relative' }}>
      <div className="container">
        {/* Title */}
        <div className="section-title-container">
          <h2 className="section-title">
            About <span>Me</span>
          </h2>
          <p className="section-subtitle">
            A glimpse into my background, academic path, and professional aspirations.
          </p>
        </div>

        {/* Content Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '48px',
            marginTop: '20px'
          }}
          className="about-grid"
        >
          {/* Left Column: Image and Download CV */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '24px'
            }}
          >
            {/* Styled Picture Wrapper with glowing gradients */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              style={{
                position: 'relative',
                width: '280px',
                height: '280px',
                borderRadius: '24px',
                padding: '4px',
                background: 'var(--gradient-accent)',
                boxShadow: 'var(--glow-shadow)',
                overflow: 'hidden'
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '20px',
                  backgroundColor: 'var(--bg-primary)',
                  overflow: 'hidden',
                  position: 'relative'
                }}
              >
                <img
                  src="/profile-pic.png"
                  alt={profile.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                  onError={(e) => {
                    // Fallback visual using initials if the image is loading/missing
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent) {
                      const placeholder = document.createElement('div');
                      placeholder.style.width = '100%';
                      placeholder.style.height = '100%';
                      placeholder.style.display = 'flex';
                      placeholder.style.alignItems = 'center';
                      placeholder.style.justifyContent = 'center';
                      placeholder.style.fontSize = '3rem';
                      placeholder.style.fontWeight = '800';
                      placeholder.style.color = 'var(--accent-cyan)';
                      placeholder.style.background = 'rgba(168, 85, 247, 0.05)';
                      placeholder.innerText = 'SBMN';
                      parent.appendChild(placeholder);
                    }
                  }}
                />
              </div>
            </motion.div>

            {/* Resume Button */}
            <a
              href={profile.resumeUrl}
              download
              className="btn btn-secondary"
              style={{
                width: '280px',
                justifyContent: 'center'
              }}
            >
              <Download size={18} />
              Download Resume
            </a>
          </div>

          {/* Right Column: Bio details */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '32px'
            }}
          >
            {/* Short Introduction card */}
            <div className="glass-card">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.25rem', marginBottom: '16px', color: 'var(--accent-cyan)' }}>
                <FileText size={20} /> Professional Summary
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: '1.7' }}>
                {profile.bio}
              </p>
            </div>

            {/* Sub-grid for Education, Goals, and Interests */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: '24px'
              }}
              className="about-details-grid"
            >
              {/* Education section */}
              <div className="glass-card">
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.25rem', marginBottom: '16px', color: 'var(--accent-purple)' }}>
                  <GraduationCap size={20} /> Education
                </h3>
                {profile.education.map((edu, idx) => (
                  <div key={idx} style={{ borderLeft: '2px solid var(--border-accent)', paddingLeft: '16px', margin: '8px 0' }}>
                    <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{edu.degree} - {edu.major}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--accent-cyan)', fontWeight: 600 }}>{edu.institution}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '4px 0' }}>{edu.duration}</div>
                    {edu.details && (
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '6px' }}>{edu.details}</p>
                    )}
                  </div>
                ))}
              </div>

              {/* Goals section */}
              <div className="glass-card">
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.25rem', marginBottom: '16px', color: 'var(--accent-cyan)' }}>
                  <Target size={20} /> Career Goals
                </h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {profile.goals.map((goal, idx) => (
                    <li key={idx} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                      <span style={{ color: 'var(--accent-cyan)', fontWeight: 'bold' }}>✓</span>
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Interests section */}
            <div className="glass-card">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.25rem', marginBottom: '16px', color: 'var(--accent-purple)' }}>
                <Heart size={20} /> Core Interests
              </h3>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '12px'
                }}
              >
                {profile.interests.map((interest, idx) => (
                  <span
                    key={idx}
                    style={{
                      background: 'var(--bg-secondary)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '30px',
                      padding: '8px 18px',
                      fontSize: '0.85rem',
                      fontWeight: 500,
                      color: 'var(--text-primary)',
                      transition: 'var(--transition-fast)'
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent-cyan)';
                      (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-color)';
                      (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                    }}
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .about-grid {
            grid-template-columns: 1.2fr 2fr !important;
          }
          .about-details-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
