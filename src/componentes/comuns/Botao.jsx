import React from 'react';

/**
 * Componente Botao limpo e altamente reutilizável.
 * @param {string} texto - Rótulo do botão
 * @param {('primario'|'secundario'|'outline'|'ghost')} variante - Estilo visual
 * @param {('sm'|'md'|'lg')} tamanho - Tamanho do botão
 * @param {React.ReactNode} iconeEsquerda - Ícone opcional à esquerda
 * @param {React.ReactNode} iconeDireita - Ícone opcional à direita
 * @param {function} onClick - Evento de clique
 * @param {string} className - Classes Tailwind adicionais
 */
export const Botao = ({
  texto,
  variante = 'primario',
  tamanho = 'md',
  iconeEsquerda,
  iconeDireita,
  onClick,
  className = '',
  type = 'button',
  ...props
}) => {
  // Variantes alinhadas ao Design System Apex Conecta
  const estilosVariantes = {
    primario: 'bg-[var(--color-secondary)] hover:bg-[#00b89d] text-white shadow-sm font-semibold transition-all duration-200 active:scale-98',
    secundario: 'bg-[var(--color-primary)] hover:bg-[#06182b] text-white font-semibold transition-all duration-200 active:scale-98',
    outline: 'border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white font-medium transition-all duration-200',
    ghost: 'text-[var(--color-primary)] hover:bg-[var(--color-surface-container-low)] font-medium transition-colors'
  };

  const estilosTamanhos = {
    sm: 'px-3 py-1.5 text-xs rounded-md gap-1.5',
    md: 'px-5 py-2.5 text-sm rounded-md gap-2',
    lg: 'px-7 py-3.5 text-base rounded-md gap-2.5 font-semibold'
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center cursor-pointer select-none ${estilosVariantes[variante]} ${estilosTamanhos[tamanho]} ${className}`}
      {...props}
    >
      {iconeEsquerda && <span className="inline-flex shrink-0">{iconeEsquerda}</span>}
      {texto && <span>{texto}</span>}
      {iconeDireita && <span className="inline-flex shrink-0">{iconeDireita}</span>}
    </button>
  );
};
