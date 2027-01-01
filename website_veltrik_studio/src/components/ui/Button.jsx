import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { setCursorState } from '../../utils/animations';

const VARIANTS = {
  primary:
    'bg-[#F2EFE9] text-[#0B0B0A] border border-[#F2EFE9] hover:bg-[#E0522D] hover:border-[#E0522D] hover:text-[#F2EFE9]',
  outline:
    'bg-transparent text-[#F2EFE9] border border-[#F2EFE9]/20 hover:border-[#F2EFE9] hover:bg-[#F2EFE9] hover:text-[#0B0B0A]',
  accent:
    'bg-[#E0522D] text-[#F2EFE9] border border-[#E0522D] hover:bg-[#F2EFE9] hover:border-[#F2EFE9] hover:text-[#0B0B0A]',
  ghost:
    'bg-transparent text-[#F2EFE9] border-0 border-b border-[#F2EFE9]/25 hover:border-[#E0522D] hover:text-[#D6C7B2] px-0 pb-1.5 pt-0',
};

const SIZES = {
  sm: 'px-4 py-2.5 text-[11px] tracking-[0.18em]',
  md: 'px-6 py-3.5 text-xs tracking-[0.16em]',
  lg: 'px-8 py-4 text-xs sm:text-sm tracking-[0.16em]',
};

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  icon = true,
  cursorLabel = 'OPEN',
  magnetic = true,
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  ...rest
}) {
  const isGhost = variant === 'ghost';
  const baseClass = [
    'group relative inline-flex items-center justify-center gap-3 font-mono uppercase font-medium',
    'transition-all duration-400 ease-expo whitespace-nowrap select-none',
    'disabled:opacity-40 disabled:pointer-events-none',
    VARIANTS[variant] || VARIANTS.primary,
    isGhost ? 'text-xs tracking-[0.18em]' : SIZES[size] || SIZES.md,
    className,
  ].join(' ');

  const content = (
    <>
      <span className="relative overflow-hidden inline-flex flex-col h-[1.25em] leading-[1.25em]">
        <span className="transition-transform duration-500 ease-expo group-hover:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="transition-transform duration-500 ease-expo group-hover:-translate-y-full"
        >
          {children}
        </span>
      </span>
      {icon && (
        <span className="relative inline-flex w-3.5 h-3.5 overflow-hidden shrink-0">
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-400 ease-expo group-hover:translate-x-4 group-hover:-translate-y-4" />
          <ArrowUpRight className="w-3.5 h-3.5 absolute -left-4 top-4 transition-transform duration-400 ease-expo group-hover:translate-x-4 group-hover:-translate-y-4" />
        </span>
      )}
    </>
  );

  const cursorHandlers = {
    onMouseEnter: () => setCursorState(cursorLabel, true),
    onMouseLeave: () => setCursorState('', false),
  };

  let element;
  if (to) {
    element = (
      <Link to={to} className={baseClass} onClick={onClick} {...cursorHandlers} {...rest}>
        {content}
      </Link>
    );
  } else if (href) {
    element = (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClass}
        onClick={onClick}
        {...cursorHandlers}
        {...rest}
      >
        {content}
      </a>
    );
  } else {
    element = (
      <button
        type={type}
        disabled={disabled}
        onClick={onClick}
        className={baseClass}
        {...cursorHandlers}
        {...rest}
      >
        {content}
      </button>
    );
  }

  return magnetic ? <MagneticButton>{element}</MagneticButton> : element;
}
