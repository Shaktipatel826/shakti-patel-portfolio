import React from 'react';

const VARIANTS = {
  primary:
    'border-cyan-400/70 bg-gradient-to-r from-cyan-500/25 via-blue-600/30 to-cyan-500/25 text-cyan-50 shadow-[0_0_24px_rgba(0,229,255,0.22)] hover:border-cyan-300 hover:shadow-[0_0_32px_rgba(0,229,255,0.42)] hover:bg-cyan-500/30',
  secondary:
    'border-blue-400/40 bg-[#08122E]/80 text-slate-100 hover:border-cyan-400/70 hover:text-cyan-100 hover:shadow-[0_0_20px_rgba(59,130,246,0.25)]',
  ghost:
    'border-transparent bg-transparent text-slate-300 hover:border-cyan-400/30 hover:bg-cyan-400/10 hover:text-cyan-200',
};

export function GlowButton({
  children,
  variant = 'primary',
  href,
  disabled = false,
  disabledReason,
  className = '',
  onClick,
  type = 'button',
  ...props
}) {
  const baseClasses = [
    'inline-flex items-center justify-center gap-2 rounded-lg border px-5 py-2.5',
    'font-mono text-xs sm:text-sm font-medium tracking-[0.1em] uppercase',
    'transition-all duration-200 cursor-pointer select-none',
    'focus-visible:outline-2 focus-visible:outline-cyan-400 focus-visible:outline-offset-2',
    disabled
      ? 'opacity-45 cursor-not-allowed border-slate-600/50 bg-slate-900/60 text-slate-400 shadow-none hover:shadow-none'
      : VARIANTS[variant] || VARIANTS.primary,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (href && !disabled) {
    return (
      <a href={href} className={baseClasses} onClick={onClick} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={baseClasses}
      aria-disabled={disabled ? 'true' : undefined}
      title={disabled && disabledReason ? disabledReason : props.title}
      onClick={(e) => {
        if (disabled) {
          e.preventDefault();
          return;
        }
        onClick?.(e);
      }}
      {...props}
    >
      {children}
    </button>
  );
}
