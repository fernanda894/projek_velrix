import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { setCursorState } from '../../utils/animations';

const VARIANTS = {
  primary:
    'bg-[#F5F5F5] text-[#080808] border border-[#F5F5F5] hover:bg-[#8B5CF6] hover:border-[#8B5CF6] hover:text-[#F5F5F5]',
  outline:
    'bg-transparent text-[#F5F5F5] border border-white/20 hover:border-[#F5F5F5] hover:bg-[#F5F5F5] hover:text-[#080808]',
  accent:
    'bg-[#8B5CF6] text-[#F5F5F5] border border-[#8B5CF6] hover:bg-[#C4B5FD] hover:border-[#C4B5FD] hover:text-[#080808]',
  ghost:
    'bg-transparent text-[#F5F5F5] border-0 border-b border-white/25 hover:border-[#8B5CF6] hover:text-[#C4B5FD] px-0 pb-1.5 pt-0',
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
