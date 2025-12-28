import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  hover?: boolean;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({
  children,
  className = '',
  padding = 'none',
  hover = false,
  onClick,
}) => {
  const paddings = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    xl: 'p-10',
  };

  const Component = onClick ? 'div' : 'div';
  const clickProps = onClick ? { onClick, className: `cursor-pointer transition-transform hover:scale-105 active:scale-95 ${className}` } : { className };

  return (
    <Component
      {...clickProps}
    >
      {children}
    </Component>
  );
};

export default Card;
