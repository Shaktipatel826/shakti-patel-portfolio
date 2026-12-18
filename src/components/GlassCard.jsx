import React from 'react';

export function GlassCard({
  children,
  className = '',
  hoverGlow = false,
  as: Component = 'div',
  ...props
}) {
  return (
    <Component
      className={[
        'relative rounded-2xl border border-cyan-400/20 bg-[#08122E]/70 backdrop-blur-md',
        'shadow-[0_12px_40px_rgba(3,7,20,0.65),inset_0_1px_0_rgba(255,255,255,0.06)]',
        hoverGlow
          ? 'transition-all duration-300 hover:border-cyan-400/50 hover:shadow-[0_16px_48px_rgba(0,229,255,0.14),inset_0_1px_0_rgba(0,229,255,0.16)]'
          : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </Component>
  );
}
