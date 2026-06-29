import React, { useState, useEffect } from 'react';
import { BarChart2, GitCommit } from 'lucide-react';
import { Github } from './BrandIcons';
import { portfolioData } from '../data/portfolio';

export const GitHubStats: React.FC = () => {
  const { profile } = portfolioData;
  const username = profile.githubUsername;
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Sync theme mutations from html attribute
  useEffect(() => {
    const currentTheme = document.documentElement.getAttribute('data-theme') as 'dark' | 'light' | 'dark';
    setTheme(currentTheme || 'dark');

    const observer = new MutationObserver(() => {
      const updatedTheme = document.documentElement.getAttribute('data-theme') as 'dark' | 'light';
      setTheme(updatedTheme || 'dark');
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });

    return () => observer.disconnect();
  }, []);

  // Theme-specific parameters for GitHub badges
  const getThemeParams = () => {
    if (theme === 'light') {
      return {
        bg: 'f8fafc',
        text: '475569',
        title: '9333ea',
        icon: '0891b2',
        line: '9333ea',
        point: '0891b2'
      };
    }
    return {
      bg: '030014',
      text: '9ca3af',
      title: 'a855f7',
      icon: '06b6d4',
      line: 'a855f7',
      point: '06b6d4'
    };
  };

  const colors = getThemeParams();
// Your self-hosted GitHub Readme Stats deployment
const baseUrl = "https://github-readme-stats-noorulla.vercel.app";

// GitHub Statistics
const statsUrl =
`${baseUrl}/api?username=${username}&show_icons=true&hide=stars,issues,prs&count_private=true&include_all_commits=true&rank_icon=github&bg_color=${colors.bg}&text_color=${colors.text}&title_color=${colors.title}&icon_color=${colors.icon}&hide_border=true&border_radius=12`;

// Top Languages
const langsUrl =
`${baseUrl}/api/top-langs?username=${username}&layout=compact&langs_count=8&hide_border=true&bg_color=${colors.bg}&text_color=${colors.text}&title_color=${colors.title}&icon_color=${colors.icon}&border_radius=12`;

// Contribution Graph
const activityUrl =
`https://github-readme-activity-graph.vercel.app/graph?username=${username}&bg_color=${colors.bg}&color=${colors.text}&line=${colors.line}&point=${colors.point}&area=true&hide_border=true`;
  return (
    <section id="github-stats" style={{ position: 'relative', paddingBottom: '40px' }}>
      <div className="container">
        {/* Title */}
        <div className="section-title-container">
          <h2 className="section-title">
            GitHub <span>Statistics</span>
          </h2>
          <p className="section-subtitle">
            A real-time snapshot of my open-source contributions, repositories, and language profiles.
          </p>
        </div>

        {/* Dashboard Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '30px',
            marginTop: '20px'
          }}
          className="github-grid"
        >
          {/* Top Row: General Stats & Languages */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: '24px'
            }}
            className="github-top-row"
          >
            {/* Stats Card */}
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.2rem', color: 'var(--accent-cyan)' }}>
                <BarChart2 size={18} /> Code Statistics
              </h3>
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '190px' }}>
                <img
                  src={statsUrl}
                  alt={`${username}'s GitHub stats`}
                  style={{ maxWidth: '100%', height: 'auto', borderRadius: '12px' }}
                  loading="lazy"
                />
              </div>
            </div>

            {/* Languages Card */}
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.2rem', color: 'var(--accent-purple)' }}>
                <Github size={18} /> Primary Languages
              </h3>
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '190px' }}>
                <img
                  src={langsUrl}
                  alt={`${username}'s Top Languages`}
                  style={{ maxWidth: '100%', height: 'auto', borderRadius: '12px' }}
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Bottom Row: Contribution Activity Graph */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.2rem', color: 'var(--accent-cyan)' }}>
              <GitCommit size={18} /> Contribution Activity Graph
            </h3>
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                overflowX: 'auto',
                width: '100%',
                borderRadius: '12px'
              }}
              className="chart-scroll"
            >
              <img
                src={activityUrl}
                alt={`${username}'s GitHub Activity Graph`}
                style={{
                  width: '100%',
                  maxWidth: '700px',
                  height: 'auto',
                  borderRadius: '12px'
                }}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .github-top-row {
            grid-template-columns: 1.2fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
