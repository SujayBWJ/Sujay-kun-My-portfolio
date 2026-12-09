import React, { useState } from 'react';
import { ArrowUpRight, Check, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { WANO_REGIONS } from '../../data/regions';
import { useScrollStore } from '../../store/useScrollStore';
import { SectionHeading } from '../ui/SectionHeading';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const ContactSection: React.FC = () => {
  const region = WANO_REGIONS[8];
  const isMobile = useScrollStore((s) => s.isMobile);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please include a short note (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.contactEmail}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.8rem 0.95rem',
    borderRadius: 0,
    color: '#F4EFE6',
    fontSize: '0.94rem',
    outline: 'none',
  };

  return (
    <section
      id="region-contact"
      className="section-shell"
      style={{
        minHeight: '100vh',
        flexDirection: 'column',
        justifyContent: 'space-between',
        paddingTop: 'clamp(5.2rem, 10vh, 6.5rem)',
        paddingBottom: '7rem',
      }}
    >
      <div
        className="section-inner"
        style={{
          marginTop: 'auto',
          marginBottom: 'auto',
          display: 'flex',
          justifyContent: 'flex-start',
        }}
      >
        <div
          className="manga-panel--dark"
          style={{
            width: '100%',
            maxWidth: isMobile ? '100%' : 'min(44vw, 590px)',
            padding: 'clamp(1.45rem, 2.8vw, 2.25rem)',
            borderTop: '6px solid #D8232A',
          }}
        >
          <SectionHeading
            sectionLabel={region.sectionLabel}
            kanji={region.kanji}
            title="LET'S BUILD SOMETHING."
            subtitle="Looking for a backend-focused developer and builder for APIs, systems work, or ambitious products? Reach out directly."
            dark
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
              gap: '1.35rem',
              marginTop: '1.1rem',
            }}
          >
            <form onSubmit={handleSubmit} noValidate style={{ display: 'grid', gap: '0.75rem' }}>
              <div>
                <label
                  htmlFor="contact-name"
                  className="mono-label"
                  style={{ display: 'block', marginBottom: '0.4rem', color: 'rgba(244, 239, 230, 0.8)' }}
                >
                  NAME
                </label>
                <input
                  id="contact-name"
                  type="text"
                  className="contact-input"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Your name"
                  style={inputStyle}
                />
                {errors.name ? (
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.78rem', color: '#FF7D78' }}>
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mono-label"
                  style={{ display: 'block', marginBottom: '0.4rem', color: 'rgba(244, 239, 230, 0.8)' }}
                >
                  EMAIL
                </label>
                <input
                  id="contact-email"
                  type="email"
                  className="contact-input"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="you@domain.com"
                  style={inputStyle}
                />
                {errors.email ? (
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.78rem', color: '#FF7D78' }}>
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mono-label"
                  style={{ display: 'block', marginBottom: '0.4rem', color: 'rgba(244, 239, 230, 0.8)' }}
                >
                  MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  className="contact-input"
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Tell me about the system, role, or idea you'd like to build..."
                  style={{ ...inputStyle, resize: 'vertical' }}
                />
                {errors.message ? (
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.78rem', color: '#FF7D78' }}>
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <button type="submit" className="btn-primary">
                  {submitted ? <Check size={15} /> : <Send size={14} />}
                  <span>{submitted ? 'OPENED EMAIL CLIENT' : 'SEND MESSAGE'}</span>
                </button>
                <span className="tech-meta" style={{ fontSize: '0.68rem', color: 'rgba(244, 239, 230, 0.6)' }}>
                  VALIDATED + MAILTO FALLBACK
                </span>
              </div>
            </form>

            <div className="contact-channels">
              <div>
                <div className="mono-label" style={{ color: 'var(--color-gold)', marginBottom: '0.75rem' }}>
                  DIRECT CHANNELS
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: '0.95rem',
                    lineHeight: 1.65,
                    color: 'rgba(244, 239, 230, 0.8)',
                  }}
                >
                  {PROFILE.tagline}. Open to backend, infrastructure, and product work.
                </p>
              </div>

              <div style={{ display: 'grid', gap: '0.75rem' }}>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    minWidth: 0,
                    maxWidth: '100%',
                    padding: '0.85rem 1rem',
                    border: '2px solid rgba(244, 239, 230, 0.3)',
                    color: '#F4EFE6',
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    boxShadow: '3px 3px 0px #D8232A',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', minWidth: 0, fontSize: '0.92rem' }}>
                    <Github size={16} style={{ flexShrink: 0 }} />
                    GitHub
                  </span>
                  <ArrowUpRight size={15} color="#E09C34" />
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    minWidth: 0,
                    maxWidth: '100%',
                    padding: '0.85rem 1rem',
                    border: '2px solid rgba(244, 239, 230, 0.3)',
                    color: '#F4EFE6',
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    boxShadow: '3px 3px 0px #D8232A',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', minWidth: 0, fontSize: '0.92rem' }}>
                    <Linkedin size={16} style={{ flexShrink: 0 }} />
                    LinkedIn
                  </span>
                  <ArrowUpRight size={15} color="#E09C34" />
                </a>

                <a
                  href={`mailto:${PROFILE.contactEmail}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    minWidth: 0,
                    maxWidth: '100%',
                    padding: '0.85rem 1rem',
                    border: '2px solid rgba(244, 239, 230, 0.3)',
                    color: '#F4EFE6',
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    boxShadow: '3px 3px 0px #D8232A',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', minWidth: 0, overflowWrap: 'anywhere', fontSize: '0.92rem' }}>
                    <Mail size={16} style={{ flexShrink: 0 }} />
                    {PROFILE.contactEmail}
                  </span>
                  <ArrowUpRight size={15} color="#E09C34" style={{ flexShrink: 0, marginLeft: '0.5rem' }} />
                </a>
              </div>
            </div>
          </div>

          <footer
            style={{
              marginTop: '1.35rem',
              paddingTop: '0.85rem',
              borderTop: '2px solid rgba(244, 239, 230, 0.16)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.75rem',
            }}
          >
            <p
              style={{
                margin: 0,
                fontSize: '0.76rem',
                color: 'rgba(244, 239, 230, 0.62)',
              }}
            >
              {PROFILE.disclaimer}
            </p>
            <span className="mono-label" style={{ fontSize: '0.72rem', color: 'rgba(244, 239, 230, 0.5)' }}>
              SUJAY · WANO PORTFOLIO
            </span>
          </footer>
        </div>
      </div>
    </section>
  );
};
