import React from 'react';

interface SectionHeadingProps {
  sectionLabel: string;
  kanji: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  sectionLabel,
  kanji,
  title,
  subtitle,
  dark = false,
}) => {
  const numMatch = sectionLabel.match(/^(\d{2})/);
  const sectionNum = numMatch ? numMatch[1] : '';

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
              {sectionLabel}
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

        <h2
          className="section-title"
          style={{
            color: dark ? '#F4EFE6' : 'var(--color-ink)',
            marginTop: '0.5rem',
          }}
        >
          {title}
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
