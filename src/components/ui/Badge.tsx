import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'gold' | 'green' | 'red';
  className?: string;
}

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const variantClass = {
    default: 'bg-stone-700 text-parchment/80 border-gold/20',
    gold: 'bg-gold/20 text-gold border-gold/40',
    green: 'bg-emerald-900/50 text-emerald-300 border-emerald-700/40',
    red: 'bg-red-900/50 text-red-300 border-red-700/40',
  }[variant];

  return (
    <span className={`inline-block px-2 py-0.5 text-xs rounded-full border ${variantClass} ${className}`}>
      {children}
    </span>
  );
}
