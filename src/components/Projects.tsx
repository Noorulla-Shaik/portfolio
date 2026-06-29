import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code } from 'lucide-react';
import { Github } from './BrandIcons';
import { portfolioData } from '../data/portfolio';

// Sub-component for individual project card to manage image loading state modularly
const ProjectCard: React.FC<{ project: typeof portfolioData.projects[0] }> = ({ project }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -8 }}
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
      {/* Image Area */}
      <div
        style={{
          width: '100%',
          height: '200px',
          position: 'relative',
          backgroundColor: 'rgba(168, 85, 247, 0.05)',
          overflow: 'hidden',
          borderBottom: '1px solid var(--border-color)'
        }}
      >
        {/* Skeleton Pulsing Loader */}
        {!imageLoaded && !imageError && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(90deg, rgba(255, 255, 255, 0.02) 25%, rgba(255, 255, 255, 0.08) 50%, rgba(255, 255, 255, 0.02) 75%)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 1.5s infinite'
            }}
          />
        )}

        {/* Fallback image view in case of load error or missing file */}
        {imageError ? (
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.05), rgba(168, 85, 247, 0.05))',
              color: 'var(--text-secondary)'
            }}
          >
            <Code size={40} style={{ color: 'var(--accent-cyan)' }} />
            <span style={{ fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.05em' }}>{project.title.toUpperCase()}</span>
          </div>
        ) : (
          <img
            src={project.imageUrl}
            alt={project.title}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: imageLoaded ? 1 : 0,
              transition: 'opacity 0.4s ease',
              transform: imageLoaded ? 'scale(1)' : 'scale(1.05)'
            }}
          />
        )}

        {/* Project Type overlay badge */}
        {project.featured && (
          <div
            style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              background: 'var(--gradient-accent)',
              color: '#fff',
              fontSize: '0.75rem',
              fontWeight: 700,
              padding: '4px 10px',
              borderRadius: '20px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
            }}
          >
            Featured
          </div>
        )}
      </div>

      {/* Info Content */}
      <div
        style={{
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          flexGrow: 1,
          gap: '16px'
        }}
      >
        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>
          {project.title}
        </h3>

        <p
          style={{
            fontSize: '0.9rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.6,
            flexGrow: 1
          }}
        >
          {project.description}
        </p>

        {/* Technology Badges */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px'
          }}
        >
          {project.technologies.map((tech, idx) => (
            <span
              key={idx}
              style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                color: 'var(--accent-cyan)',
                backgroundColor: 'rgba(6, 182, 212, 0.05)',
                border: '1px solid rgba(6, 182, 212, 0.15)',
                padding: '4px 10px',
                borderRadius: '6px'
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div
          style={{
            display: 'flex',
            gap: '12px',
            marginTop: '8px'
          }}
        >
        {project.githubUrl && (
        <a
        href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
            style={{
              flex: 1,
              padding: '8px 16px',
              fontSize: '0.85rem',
              borderRadius: '6px'
            }}
          >
            <Github size={16} /> Code
          </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{
                flex: 1,
                padding: '8px 16px',
                fontSize: '0.85rem',
                borderRadius: '6px'
              }}
            >
              <ExternalLink size={16} /> Demo
            </a>
          )}
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </motion.div>
  );
};

export const Projects: React.FC = () => {
  const { projects } = portfolioData;

  return (
    <section id="projects" style={{ position: 'relative' }}>
      <div className="container">
        {/* Title */}
        <div className="section-title-container">
          <h2 className="section-title">
            My <span>Projects</span>
          </h2>
          <p className="section-subtitle">
            A curation of my practical software builds, ranging from artificial intelligence platforms to web utilities.
          </p>
        </div>

        {/* Grid Container */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '30px',
            marginTop: '20px'
          }}
          className="projects-grid"
        >
          {projects.map((project, idx) => (
            <ProjectCard key={idx} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};
