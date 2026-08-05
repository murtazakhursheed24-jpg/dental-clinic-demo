import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'white';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', fullWidth, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-full font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2',
          {
            'bg-accent text-white hover:bg-accent-hover shadow-lg shadow-teal-100': variant === 'primary',
            'bg-primary text-white hover:bg-primary/90 shadow-lg': variant === 'secondary',
            'border-2 border-primary text-primary hover:bg-primary/5': variant === 'outline',
            'bg-white text-primary hover:bg-white/90 shadow-sm': variant === 'white',
            'hover:bg-primary/5 text-primary': variant === 'ghost',
            'text-sm px-4 py-2': size === 'sm',
            'text-base px-6 py-3': size === 'md',
            'text-lg px-8 py-4': size === 'lg',
            'w-full': fullWidth,
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';

export function Container({ className, children, id }: { className?: string; children: React.ReactNode; id?: string }) {
  return (
    <div id={id} className={cn('w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8', className)}>
      {children}
    </div>
  );
}

export function Section({ className, children, id, bg = 'white' }: { className?: string; children: React.ReactNode; id?: string, bg?: 'white' | 'secondary' | 'primary' | 'accent' }) {
  return (
    <section 
      id={id} 
      className={cn(
        'py-16 md:py-24',
        {
          'bg-white': bg === 'white',
          'bg-secondary': bg === 'secondary',
          'bg-primary text-white': bg === 'primary',
          'bg-accent text-white': bg === 'accent',
        },
        className
      )}
    >
      {children}
    </section>
  );
}

export function SectionTitle({ 
  label, 
  title, 
  subtitle, 
  centered = true,
  light = false
}: { 
  label?: string; 
  title: string; 
  subtitle?: string; 
  centered?: boolean;
  light?: boolean;
}) {
  return (
    <div className={cn('mb-12 md:mb-16', { 'text-center max-w-3xl mx-auto': centered })}>
      {label && (
        <span className={cn(
          'inline-block px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase mb-4',
          light ? 'bg-white/10 text-white' : 'bg-accent/10 text-accent'
        )}>
          {label}
        </span>
      )}
      <h2 className={cn('text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4 md:leading-[1.2]', light ? 'text-white' : 'text-primary')}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn('text-lg', light ? 'text-white/80' : 'text-slate-gray')}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
