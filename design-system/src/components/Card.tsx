import React, { useState } from 'react';

interface CardProps {
  title?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  badge?: string;
  badgeVariant?: 'green' | 'red' | 'gold' | 'blue';
  href?: string;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const badgeColors: Record<string, { bg: string; color: string; border: string }> = {
  green: { bg: 'rgba(76, 176, 80, 0.1)', color: '#4cb050', border: 'rgba(76, 176, 80, 0.2)' },
  red: { bg: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: 'rgba(239, 68, 68, 0.2)' },
  gold: { bg: 'rgba(251, 169, 25, 0.1)', color: '#fba919', border: 'rgba(251, 169, 25, 0.2)' },
  blue: { bg: 'rgba(43, 91, 154, 0.1)', color: '#2b5b9a', border: 'rgba(43, 91, 154, 0.2)' },
};

export const Card: React.FC<CardProps> = ({
  title,
  description,
  image,
  imageAlt,
  badge,
  badgeVariant = 'blue',
  href,
  children,
  className = '',
  style,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const cardStyle: React.CSSProperties = {
    background: 'var(--color-surface)',
    borderRadius: 'var(--radius-lg)',
    padding: '1.5rem',
    border: `1px solid ${isHovered ? 'var(--color-primary)' : 'var(--color-border)'}`,
    boxShadow: isHovered ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
    transition: 'var(--transition)',
    transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    cursor: href ? 'pointer' : 'default',
    fontFamily: 'var(--font-body)',
    overflow: 'hidden',
    ...style,
  };

  const content = (
    <div
      style={cardStyle}
      className={className}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {image && (
        <img
          src={image}
          alt={imageAlt || title || ''}
          style={{
            width: '100%',
            height: '200px',
            objectFit: 'cover',
            borderRadius: 'var(--radius-sm)',
            marginBottom: '0.5rem',
          }}
        />
      )}
      {badge && (
        <span
          style={{
            display: 'inline-block',
            fontSize: '0.75rem',
            fontWeight: 600,
            padding: '0.25rem 0.75rem',
            borderRadius: 'var(--radius-full)',
            alignSelf: 'flex-start',
            ...badgeColors[badgeVariant],
          }}
        >
          {badge}
        </span>
      )}
      {title && (
        <h3
          style={{
            fontSize: '1.25rem',
            fontWeight: 700,
            color: 'var(--color-text-primary)',
            fontFamily: 'var(--font-heading)',
            lineHeight: 1.3,
          }}
        >
          {title}
        </h3>
      )}
      {description && (
        <p
          style={{
            fontSize: '0.95rem',
            color: 'var(--color-text-secondary)',
            lineHeight: 1.6,
            flex: 1,
          }}
        >
          {description}
        </p>
      )}
      {children}
    </div>
  );

  if (href) {
    return <a href={href} style={{ textDecoration: 'none', display: 'block' }}>{content}</a>;
  }

  return content;
};
