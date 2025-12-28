import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
  animate?: boolean;
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'sm',
  icon,
  animate = false,
  className = '',
}) => {
  const variants = {
    default: 'bg-gray-50 text-gray-600 border-gray-100',
    success: 'bg-green-50 text-green-600 border-green-100',
    warning: 'bg-amber-50 text-amber-600 border-amber-100',
    danger: 'bg-red-50 text-red-600 border-red-100',
    info: 'bg-blue-50 text-blue-600 border-blue-100',
  };

  const sizes = {
    sm: 'px-3 py-1 text-[10px]',
    md: 'px-4 py-1.5 text-xs',
  };

  return (
    <span className={`
      inline-flex items-center gap-1.5 rounded-full font-black uppercase tracking-widest border
      ${variants[variant]} ${sizes[size]} ${className}
    `}>
      {icon && (
        <span className={`flex-shrink-0 ${animate ? 'animate-spin' : ''}`}>
          {icon}
        </span>
      )}
      {children}
    </span>
  );
};

export default Badge;
