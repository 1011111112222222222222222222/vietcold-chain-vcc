import React from 'react';
import { cn } from '@/lib/utils';
import { RfqStatus } from '@/lib/store';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  status?: RfqStatus;
  variant?: 'default' | 'orange' | 'slate' | 'green' | 'blue';
}

export function Badge({ className, status, variant = 'default', children, ...props }: BadgeProps) {
  let colorStyles = "bg-vcc-slate-100 text-vcc-slate-800 border-vcc-slate-200";

  if (status) {
    switch (status) {
      case 'pending':
        colorStyles = "bg-amber-50 text-amber-800 border-amber-200/80";
        break;
      case 'contacting':
        colorStyles = "bg-sky-50 text-sky-800 border-sky-200/80";
        break;
      case 'quoted':
        colorStyles = "bg-indigo-50 text-indigo-800 border-indigo-200/80";
        break;
      case 'closed':
        colorStyles = "bg-emerald-50 text-emerald-800 border-emerald-200/80 font-semibold";
        break;
      case 'completed':
        colorStyles = "bg-emerald-100 text-emerald-900 border-emerald-300";
        break;
      case 'cancelled':
        colorStyles = "bg-rose-50 text-rose-700 border-rose-200";
        break;
    }
  } else {
    switch (variant) {
      case 'orange':
        colorStyles = "bg-vcc-orange-50 text-vcc-orange-800 border-vcc-orange-200";
        break;
      case 'green':
        colorStyles = "bg-emerald-50 text-emerald-800 border-emerald-200";
        break;
      case 'blue':
        colorStyles = "bg-sky-50 text-sky-800 border-sky-200";
        break;
      case 'slate':
        colorStyles = "bg-vcc-slate-100 text-vcc-slate-700 border-vcc-slate-200";
        break;
    }
  }

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border tracking-wide",
        colorStyles,
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
