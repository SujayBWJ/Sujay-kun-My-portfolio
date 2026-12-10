import React, { useState } from 'react';
import { Languages } from 'lucide-react';

interface SectionHeadingProps {
  sectionLabel: string;
  plainSectionLabel?: string;
  kanji: string;
  title: string;
  plainTitle?: string;
  subtitle?: string;
  dark?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  sectionLabel,
  plainSectionLabel,
  kanji,
  title,
  plainTitle,
  subtitle,
  dark = false,
}) => {
  const [plainLanguage, setPlainLanguage] = useState(false);
  const numMatch = sectionLabel.match(/^(\d{2})/);
  const sectionNum = numMatch ? numMatch[1] : '';
  const displayedSectionLabel =
    plainLanguage && plainSectionLabel ? plainSectionLabel : sectionLabel;
  const displayedTitle = plainLanguage && plainTitle ? plainTitle : title;

  return (
    <header style={{ marginBottom: 'clamp(1.25rem, 2.5vw, 1.9rem)' }}>
      <div
        style={{
          borderBottom: `2px solid ${dark ? 'rgba(244, 239, 230, 0.25)' : '#141110'}`,
          paddingBottom: '0.85rem',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '0.75rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              flexWrap: 'wrap',
              minWidth: 0,
            }}
          >
            <span
              style={{
                display: 'inline-block',
                padding: '0.18rem 0.55rem',
                backgroundColor: 'var(--color-vermilion)',
                color: '#FFFFFF',
                fontFamily: 'var(--font-condensed)',
                fontSize: '0.76rem',
                fontWeight: 700,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                clipPath: 'polygon(0 0, 100% 0, calc(100% - 6px) 100%, 0 100%)',
              }}
            >
              {displayedSectionLabel}
            </span>

            <span
              className="brush-accent"
              style={{
                fontSize: '0.92rem',
                whiteSpace: 'nowrap',
                color: dark ? 'rgba(244, 239, 230, 0.65)' : 'var(--color-muted)',
              }}
            >
              {kanji}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', flexShrink: 0 }}>
            {plainTitle ? (
              <button
                type="button"
                aria-label={
                  plainLanguage
                    ? 'Show the Wano-themed heading'
                    : 'Translate this heading into plain English'
                }
                aria-pressed={plainLanguage}
                title={plainLanguage ? 'Show themed heading' : 'Show plain-English heading'}
                onClick={() => setPlainLanguage((current) => !current)}
                style={{
                  minWidth: 48,
                  minHeight: 44,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.2rem',
                  padding: '0.25rem 0.4rem',
                  border: `1px solid ${dark ? 'rgba(244, 239, 230, 0.45)' : 'rgba(20, 17, 16, 0.45)'}`,
                  background: plainLanguage ? 'var(--color-vermilion)' : 'transparent',
                  color: plainLanguage ? '#FFFFFF' : dark ? '#F4EFE6' : 'var(--color-ink)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.58rem',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  cursor: 'pointer',
                }}
              >
                <Languages size={13} aria-hidden="true" />
                <span>{plainLanguage ? 'WANO' : 'EN'}</span>
              </button>
            ) : null}
            {sectionNum ? (
              <span
                aria-hidden="true"
                className={`manga-outline-num ${dark ? 'manga-outline-num--dark' : ''}`}
                style={{ flexShrink: 0, marginTop: '-0.15rem' }}
              >
                {sectionNum}
              </span>
            ) : null}
          </div>
        </div>

        <h2
          className="section-title"
          style={{
            color: dark ? '#F4EFE6' : 'var(--color-ink)',
            marginTop: '0.5rem',
          }}
        >
          {displayedTitle}
        </h2>
      </div>

      {subtitle ? (
        <p
          style={{
            margin: '0.8rem 0 0',
            maxWidth: '62ch',
            fontFamily: 'var(--font-sans)',
            fontSize: '1rem',
            fontWeight: 500,
            lineHeight: 1.6,
            letterSpacing: '-0.01em',
            color: dark ? 'rgba(244, 239, 230, 0.78)' : 'var(--color-ink-soft)',
          }}
        >
          {subtitle}
        </p>
      ) : null}
    </header>
  );
};
