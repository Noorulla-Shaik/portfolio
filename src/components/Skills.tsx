import React from 'react';
import { motion } from 'framer-motion';
import {
  Terminal,
  Coffee,
  Cpu,
  Code,
  Layers,
  Globe,
  Palette,
  Wind,
  Server,
  Activity,
  Sparkles,
  Flame,
  Cloud,
  GitBranch,
  Sliders,
  HelpCircle
} from 'lucide-react';
import { Github } from './BrandIcons';
import { portfolioData } from '../data/portfolio';

// Icon mapping table for safe tree-shaking
const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Terminal,
  Coffee,
  Cpu,
  Code,
  Layers,
  Globe,
  Palette,
  Wind,
  Server,
  Activity,
  Sparkles,
  Flame,
  Cloud,
  GitBranch,
  Github,
  Sliders
};

export const Skills: React.FC = () => {
  const { skillCategories } = portfolioData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut'
      }
    }
  } as const;

  return (
    <section id="skills" style={{ position: 'relative' }}>
      <div className="container">
        {/* Title */}
        <div className="section-title-container">
          <h2 className="section-title">
            My <span>Skills</span>
          </h2>
          <p className="section-subtitle">
            A comprehensive overview of programming languages, libraries, frameworks, cloud platforms, and developer tools.
          </p>
        </div>

        {/* Categories Stack */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '40px',
            marginTop: '20px'
          }}
        >
          {skillCategories.map((cat, catIdx) => (
            <div key={catIdx}>
              {/* Category Header */}
              <h3
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  marginBottom: '20px',
                  color: 'var(--text-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <span
                  style={{
                    display: 'inline-block',
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: catIdx % 2 === 0 ? 'var(--accent-cyan)' : 'var(--accent-purple)'
                  }}
                />
                {cat.category}
              </h3>

              {/* Skills Grid */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
                  gap: '16px'
                }}
              >
                {cat.skills.map((skill, skillIdx) => {
                  const IconComponent = iconMap[skill.iconName] || HelpCircle;
                  return (
                    <motion.div
                      key={skillIdx}
                      variants={cardVariants}
                      whileHover={{ scale: 1.05, y: -4 }}
                      style={{
                        cursor: 'pointer'
                      }}
                    >
                      <div
                        className="glass-card"
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '16px',
                          padding: '24px',
                          textAlign: 'center',
                          height: '100%'
                        }}
                      >
                        {/* Icon Container */}
                        <div
                          style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '12px',
                            background: 'var(--bg-secondary)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: catIdx % 2 === 0 ? 'var(--accent-cyan)' : 'var(--accent-purple)',
                            border: '1px solid var(--border-color)',
                            boxShadow: 'inset 0 0 10px rgba(255, 255, 255, 0.02)'
                          }}
                          className="skill-icon-box"
                        >
                          <IconComponent size={24} />
                        </div>

                        {/* Name */}
                        <span
                          style={{
                            fontSize: '0.95rem',
                            fontWeight: 600,
                            color: 'var(--text-primary)'
                          }}
                        >
                          {skill.name}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
