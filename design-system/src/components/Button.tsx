import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
}

const variantStyles: Record<ButtonVariant, React.CSSProperties> = {
  primary: {
    backgroundColor: 'var(--color-primary)',
    color: '#ffffff',
    border: 'none',
  },
  secondary: {
    backgroundColor: 'var(--color-text-primary)',
    color: '#ffffff',
    border: 'none',
  },
  outline: {
    backgroundColor: 'transparent',
    color: 'var(--color-text-primary)',
    border: '1.5px solid var(--color-border)',
  },
  ghost: {
    backgroundColor: 'transparent',
    color: 'var(--color-text-secondary)',
    border: 'none',
  },
  danger: {
    backgroundColor: 'var(--color-red)',
    color: '#ffffff',
    border: 'none',
  },
};

const sizeStyles: Record<string, React.CSSProperties> = {
  sm: { padding: '0.375rem 1rem', fontSize: '0.75rem' },
  md: { padding: '0.75rem 1.5rem', fontSize: '0.875rem' },
  lg: { padding: '1rem 2rem', fontSize: '1rem' },
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  style,
  children,
  ...props
}) => {
  const baseStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    fontWeight: 600,
    borderRadius: 'var(--radius-full)',
    cursor: props.disabled ? 'not-allowed' : 'pointer',
    transition: 'var(--transition)',
    fontFamily: 'var(--font-body)',
    lineHeight: 1.5,
    whiteSpace: 'nowrap',
    opacity: props.disabled ? 0.5 : 1,
    outline: 'none',
    ...variantStyles[variant],
    ...sizeStyles[size],
    ...style,
  };

  return (
    <button
      style={baseStyle}
      onMouseEnter={(e) => {
        if (!props.disabled) {
          if (variant === 'outline') {
            e.currentTarget.style.backgroundColor = 'var(--color-muted)';
          } else if (variant === 'ghost') {
            e.currentTarget.style.backgroundColor = 'var(--color-muted)';
          } else if (variant === 'primary') {
            e.currentTarget.style.backgroundColor = 'var(--color-primary-hover)';
          }
        }
      }}
      onMouseLeave={(e) => {
        if (!props.disabled) {
          Object.assign(e.currentTarget.style, variantStyles[variant]);
        }
      }}
      {...props}
    >
      {children}
    </button>
  );
};
