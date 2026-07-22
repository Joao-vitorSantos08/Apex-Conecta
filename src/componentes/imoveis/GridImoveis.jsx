import React from 'react';
import { CardImovel } from '../imoveis/CardImovel';

/**
 * Grid responsável pela renderização limpa dos cards de imóveis.
 */
export const GridImoveis = ({ imoveis, titulo, subtitulo }) => {
  return (
    <section className="py-16 bg-[var(--color-surface)]">
      <div className="max-w-[var(--container-max)] mx-auto px-4 sm:px-6 lg:px-8">
        {(titulo || subtitulo) && (
          <div className="text-center max-w-2xl mx-auto mb-12">
            {subtitulo && (
              <span className="text-xs uppercase tracking-widest text-[var(--color-tertiary)] font-bold block mb-2">
                {subtitulo}
              </span>
            )}
            {titulo && (
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-primary)] tracking-tight">
                {titulo}
              </h2>
            )}
            <div className="w-16 h-1 bg-[var(--color-secondary)] mx-auto mt-4 rounded-full" />
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {imoveis.map((imovel) => (
            <CardImovel key={imovel.id} imovel={imovel} />
          ))}
        </div>
      </div>
    </section>
  );
};
