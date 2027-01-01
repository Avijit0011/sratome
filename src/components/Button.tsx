import React from 'react';
import {Link} from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'dark' | 'gold' | 'outline-light';
type ButtonSize = 'sm' | 'md' | 'lg';

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-[#D9232E] text-white hover:bg-[#B91C25] border border-transparent shadow-sm',
  secondary:
    'bg-white text-[#0E1324] border border-[#EADBC3] hover:border-[#0E1324] hover:bg-[#FFF9F0]',
  dark:
    'bg-[#0E1324] text-[#FEF4E4] hover:bg-[#1E2640] border border-transparent shadow-xs',
  gold:
    'bg-[#F4B938] text-[#0E1324] hover:bg-[#E5AA28] border border-[#0E1324]/10 shadow-xs',
  'outline-light':
    'bg-transparent text-white border border-white/30 hover:bg-[#FEF4E4] hover:text-[#0E1324]',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-[13px] min-h-[38px]',
  md: 'px-6 py-3 text-[14px] min-h-[44px]',
  lg: 'px-7 py-3.5 text-[15px] min-h-[48px]',
};

const baseClasses =
  'inline-flex items-center justify-center gap-2 font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 rounded-[4px] transition-all duration-200 cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed';

interface LinkButtonProps {
  to: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

export function LinkButton({
  to,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
}: LinkButtonProps) {
  return (
    <Link to={to} className={`${baseClasses} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}>
      {children}
    </Link>
  );
}

interface ActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

export function ActionButton({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ActionButtonProps) {
  return (
    <button
      className={`${baseClasses} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
