import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'gold' | 'default' | 'secondary' | 'success';
  className?: string;
}

export default function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const getVariantStyle = () => {
    switch (variant) {
      case 'gold':
        return { backgroundColor: '#FFDF9F', color: '#261A00' };
      case 'success':
        return { backgroundColor: '#C8E6D1', color: '#0F4A24' };
      case 'secondary':
        return { backgroundColor: '#DADFF5', color: '#0F224A' };
      default:
        return { backgroundColor: '#EFEDF1', color: '#1B1B1E' };
    }
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${className}`}
      style={getVariantStyle()}
    >
      {children}
    </span>
  );
}
