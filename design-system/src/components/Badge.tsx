import React from 'react';

type BadgeVariant = 'default' | 'primary' | 'green' | 'red' | 'gold' | 'blue';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

const variantStyles: Record<BadgeVariant, React.CSSProperties> = {
  default: { backgroundColor: 'var(--color-muted)', color: 'var(--color-text-secondary)' },
  primary: { backgroundColor: 'rgba(43, 91, 154, 0.1)', color: '#2b5b9a' },
  green: { backgroundColor: 'rgba(76, 176, 80, 0.1)', color: '#4cb050' },
  red: { backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' },
  gold: { backgroundColor: 'rgba(251, 169, 25, 0.1)', color: '#fba919' },
  blue: { backgroundColor: 'rgba(43, 91, 154, 0.08)', color: '#2b5b9a' },
};

export const Badge: React.FC<BadgeProps> = ({ variant = 'default', children, style }) => (
  <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      fontSize: '0.75rem',
      fontWeight: 600,
      padding: '0.25rem 0.75rem',
      borderRadius: 'var(--radius-full)',
      whiteSpace: 'nowrap',
      lineHeight: 1.5,
      border: `1px solid transparent`,
      fontFamily: 'var(--font-body)',
      ...variantStyles[variant],
      ...style,
    }}
  >
    {children}
  </span>
);
