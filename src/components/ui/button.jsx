import React from 'react'

export function Button({ variant='default', className='', asChild, children, ...props }) {
  const base = 'inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-medium shadow-sm transition active:scale-[.99]';
  const variants = {
    default: 'bg-primary text-white hover:opacity-90',
    secondary: 'bg-muted text-foreground hover:opacity-90 border border-border',
    ghost: 'bg-transparent',
  };
  const Comp = asChild ? 'span' : 'button';
  return <Comp className={`${base} ${variants[variant] || variants.default} ${className}`} {...props}>{children}</Comp>
}
