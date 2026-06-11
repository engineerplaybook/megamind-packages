import React from 'react';

interface GradientTextProps {
  children: React.ReactNode;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'span' | 'p';
  style?: React.CSSProperties;
  from?: string;
  via?: string;
  to?: string;
}

export const GradientText: React.FC<GradientTextProps> = ({
  children,
  as: Tag = 'span',
  style,
  from = 'var(--color-text-primary)',
  via = 'var(--color-primary)',
  to = 'var(--color-green)',
}) => {
  const gradientStyle: React.CSSProperties = {
    background: `linear-gradient(135deg, ${from} 0%, ${via} 50%, ${to} 100%)`,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    ...style,
  };

  return <Tag style={gradientStyle}>{children}</Tag>;
};
