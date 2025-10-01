import React from 'react'

export function Badge({ variant='secondary', className='', children }) {
  const base = 'inline-flex items-center rounded-full border px-3 py-1 text-xs';
  const variants = {
    secondary: 'bg-muted border-border',
  };
  return <span className={`${base} ${variants[variant] || ''} ${className}`}>{children}</span>
}
