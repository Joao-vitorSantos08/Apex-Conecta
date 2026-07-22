import React from 'react';

/**
 * Componente Badge para tags e destaques.
 */
export const Badge = ({ texto, variante = 'primario', className = '' }) => {
  const variantes = {
    primario: 'bg-[var(--color-primary)] text-white',
    secundario: 'bg-[var(--color-secondary-container)] text-[var(--color-on-secondary-container)] font-semibold',
    destaque: 'bg-[var(--color-tertiary-container)] text-[var(--color-on-tertiary-container)] font-semibold',
    neutro: 'bg-[var(--color-surface-container-high)] text-[var(--color-on-surface-variant)]'
  };

  return (
    <span className={`inline-block px-2.5 py-1 text-xs uppercase tracking-wider rounded-md ${variantes[variante]} ${className}`}>
      {texto}
    </span>
  );
};
