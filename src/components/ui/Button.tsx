import React from 'react';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading = false, children, disabled, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vcc-orange-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none select-none";

    const variantStyles = {
      primary: "bg-vcc-orange-600 hover:bg-vcc-orange-700 active:bg-vcc-orange-800 text-white shadow-sm shadow-orange-950/10",
      secondary: "bg-white border border-vcc-slate-300 hover:border-vcc-slate-700 text-vcc-slate-900 hover:bg-vcc-slate-50 shadow-sm",
      outline: "border border-vcc-slate-200 hover:border-vcc-slate-400 text-vcc-slate-800 hover:bg-vcc-slate-50",
      ghost: "text-vcc-slate-700 hover:text-vcc-orange-600 hover:bg-vcc-slate-100/60 p-0",
      danger: "bg-rose-600 hover:bg-rose-700 text-white shadow-sm",
    };

    const sizeStyles = {
      sm: "h-9 px-3.5 text-xs gap-1.5",
      md: "h-11 px-5 text-sm gap-2", // Minimum thumb-zone friendly
      lg: "h-12 px-6 text-base gap-2.5",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        {...props}
      >
        {isLoading && <Loader2 className="w-4 h-4 animate-spin shrink-0" />}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
