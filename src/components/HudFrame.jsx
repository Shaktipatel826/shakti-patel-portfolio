import React from 'react';

export function HudFrame({
  children,
  label,
  className = '',
  bracketClassName = 'border-cyan-400/70',
  as: Component = 'div',
}) {
  return (
    <Component className={`relative ${className}`}>
      {/* Corner brackets */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 ${bracketClassName}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2 ${bracketClassName}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 ${bracketClassName}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 ${bracketClassName}`}
      />

      {label ? (
        <div className="mb-2 flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-cyan-300/90 uppercase">
          <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#00E5FF]" />
          <span>{label}</span>
        </div>
      ) : null}

      {children}
    </Component>
  );
}
