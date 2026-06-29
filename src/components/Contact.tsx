import React, { useState } from 'react';
import emailjs from "@emailjs/browser"; 
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, FileText, Send, CheckCircle } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import { portfolioData } from '../data/portfolio';

export const Contact: React.FC = () => {
  const { socialLinks } = portfolioData;
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!formData.name || !formData.email || !formData.message) return;

  setIsSubmitting(true);

  try {
    await emailjs.send(
      "service_voidhunter57",
      "template_sfin0da",
      {
        name: formData.name,
        email: formData.email,
        message: formData.message,
      },
      "AgbwPtKmt84zAeyQ6"
    );

    setSubmitSuccess(true);

    setFormData({
      name: "",
      email: "",
      message: "",
    });

    setTimeout(() => {
      setSubmitSuccess(false);
    }, 5000);

  } catch (error) {
    console.error("EmailJS Error:", error);
    alert("Failed to send message. Please try again.");
  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <section id="contact" style={{ position: 'relative' }}>
      <div className="container">
        {/* Title */}
        <div className="section-title-container">
          <h2 className="section-title">
            Contact <span>Me</span>
          </h2>
          <p className="section-subtitle">
            Have a project in mind, want to collaborate, or just say hello? Drop me a message!
          </p>
        </div>

        {/* Content Split Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '40px',
            marginTop: '20px'
          }}
          className="contact-grid"
        >
          {/* Left Column: Direct Links */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '20px'
            }}
          >
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px' }}>
              Connect directly with me
            </h3>
            
            {/* Email link */}
            <a
              href={socialLinks.email}
              className="glass-card"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                textDecoration: 'none',
                padding: '24px'
              }}
            >
              <div style={{ color: 'var(--accent-cyan)', background: 'rgba(6, 182, 212, 0.05)', padding: '12px', borderRadius: '12px', border: '1px solid rgba(6, 182, 212, 0.1)' }}>
                <Mail size={24} />
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Email Address</div>
                <div style={{ fontSize: '1rem', color: 'var(--text-primary)', fontWeight: 600, wordBreak: 'break-all' }}>
                  {socialLinks.email.replace('mailto:', '')}
                </div>
              </div>
            </a>

            {/* LinkedIn */}
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                textDecoration: 'none',
                padding: '24px'
              }}
            >
              <div style={{ color: 'var(--accent-purple)', background: 'rgba(168, 85, 247, 0.05)', padding: '12px', borderRadius: '12px', border: '1px solid rgba(168, 85, 247, 0.1)' }}>
                <Linkedin size={24} />
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500 }}>LinkedIn Profile</div>
                <div style={{ fontSize: '1rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                  Shaik Baba Mohiddin Noorulla
                </div>
              </div>
            </a>

            {/* GitHub */}
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                textDecoration: 'none',
                padding: '24px'
              }}
            >
              <div style={{ color: 'var(--accent-cyan)', background: 'rgba(6, 182, 212, 0.05)', padding: '12px', borderRadius: '12px', border: '1px solid rgba(6, 182, 212, 0.1)' }}>
                <Github size={24} />
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500 }}>GitHub Handle</div>
                <div style={{ fontSize: '1rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                  {socialLinks.github.replace('https://github.com/', '')}
                </div>
              </div>
            </a>

            {/* Resume CV */}
            <a
              href={socialLinks.resume}
              download
              className="glass-card"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                textDecoration: 'none',
                padding: '24px'
              }}
            >
              <div style={{ color: 'var(--accent-purple)', background: 'rgba(168, 85, 247, 0.05)', padding: '12px', borderRadius: '12px', border: '1px solid rgba(168, 85, 247, 0.1)' }}>
                <FileText size={24} />
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Resume</div>
                <div style={{ fontSize: '1rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                  Download Resume 
                </div>
              </div>
            </a>
          </div>

          {/* Right Column: Custom Form */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>
              Send an Instant Message
            </h3>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Name field */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="John Doe"
                  style={{
                    backgroundColor: 'var(--input-bg)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    padding: '12px 16px',
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-primary)',
                    fontSize: '0.95rem',
                    outline: 'none',
                    transition: 'var(--transition-fast)'
                  }}
                  onFocus={(e) => (e.target.style.borderColor = 'var(--accent-cyan)')}
                  onBlur={(e) => (e.target.style.borderColor = 'var(--border-color)')}
                />
              </div>

              {/* Email field */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="johndoe@example.com"
                  style={{
                    backgroundColor: 'var(--input-bg)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    padding: '12px 16px',
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-primary)',
                    fontSize: '0.95rem',
                    outline: 'none',
                    transition: 'var(--transition-fast)'
                  }}
                  onFocus={(e) => (e.target.style.borderColor = 'var(--accent-purple)')}
                  onBlur={(e) => (e.target.style.borderColor = 'var(--border-color)')}
                />
              </div>

              {/* Message field */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Your Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  placeholder="Write your message here..."
                  style={{
                    backgroundColor: 'var(--input-bg)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    padding: '12px 16px',
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-primary)',
                    fontSize: '0.95rem',
                    outline: 'none',
                    resize: 'vertical',
                    transition: 'var(--transition-fast)'
                  }}
                  onFocus={(e) => (e.target.style.borderColor = 'var(--accent-cyan)')}
                  onBlur={(e) => (e.target.style.borderColor = 'var(--border-color)')}
                />
              </div>

              {/* Success and Submit Button Grid */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '4px' }}>
                <AnimatePresence>
                  {submitSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        backgroundColor: 'rgba(34, 197, 94, 0.05)',
                        border: '1px solid rgba(34, 197, 94, 0.2)',
                        borderRadius: '8px',
                        padding: '12px',
                        color: '#22c55e',
                        fontSize: '0.9rem',
                        fontWeight: 500
                      }}
                    >
                      <CheckCircle size={18} /> Message sent successfully! I will get back to you soon.
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary"
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    border: 'none',
                    opacity: isSubmitting ? 0.7 : 1,
                    cursor: isSubmitting ? 'not-allowed' : 'pointer'
                  }}
                >
                  {isSubmitting ? (
                    'Sending Message...'
                  ) : (
                    <>
                      Send Message <Send size={16} />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .contact-grid {
            grid-template-columns: 1fr 1.3fr !important;
          }
        }
      `}</style>
    </section>
  );
};
