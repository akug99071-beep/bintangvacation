import type { ReactNode, HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  interactive?: boolean;
  elevated?: boolean;
}

export default function Card({
  children,
  interactive = false,
  elevated = true,
  className = '',
  ...props
}: CardProps) {
  const baseClasses = 'bg-surface-container-lowest rounded-md p-6';
  const elevatedClasses = elevated ? 'shadow-card hover:shadow-xl' : '';
  const interactiveClasses = interactive
    ? 'cursor-pointer hover:bg-surface-container-low transition-state-change'
    : 'transition-state-change';

  return (
    <div
      className={`${baseClasses} ${elevatedClasses} ${interactiveClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
