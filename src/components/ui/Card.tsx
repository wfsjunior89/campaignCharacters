import React from 'react';

interface CardProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  titleRight?: React.ReactNode;
}

export function Card({ title, children, className = '', titleRight }: CardProps) {
  return (
    <div className={`card-fantasy ${className}`}>
      {title && (
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-gold/20">
          <h3 className="font-display text-gold text-xs uppercase tracking-widest">{title}</h3>
          {titleRight && <div>{titleRight}</div>}
        </div>
      )}
      {children}
    </div>
  );
}
