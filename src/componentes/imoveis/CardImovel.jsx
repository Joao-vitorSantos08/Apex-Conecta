import React, { useState } from 'react';
import { Heart, Bed, Bath, Car, Maximize2, MapPin } from 'lucide-react';
import { Badge } from '../comuns/Badge';
import { Botao } from '../comuns/Botao';

/**
 * Card de Imóvel alinhado ao Google Stitch Apex Conecta (Quiet Luxury & High Precision).
 */
export const CardImovel = ({ imovel }) => {
  const [salvo, setSalvo] = useState(false);

  const toggleSalvar = (e) => {
    e.stopPropagation();
    setSalvo(!salvo);
  };

  return (
    <article className="group bg-white rounded-xl overflow-hidden border border-[var(--color-surface-container-high)] hover:border-[var(--color-outline-variant)] transition-all duration-300 hover:shadow-xl flex flex-col h-full">
      {/* Container da Imagem com Glassmorphism Heart */}
      <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
        <img
          src={imovel.imagem}
          alt={imovel.titulo}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        
        {/* Tags Superiores */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          <Badge texto={imovel.categoria} variante="secundario" />
          {imovel.tags && imovel.tags.map((tag, idx) => (
            <Badge key={idx} texto={tag} variante="primario" />
          ))}
        </div>

        {/* Botão Salvar (Favorito com Glassmorphism) */}
        <button
          onClick={toggleSalvar}
          aria-label="Salvar imóvel"
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-gray-700 hover:text-red-550 hover:bg-white transition-all shadow-sm active:scale-90 cursor-pointer"
        >
          <Heart
            size={18}
            className={salvo ? "fill-red-550 text-red-550" : "text-gray-700"}
          />
        </button>

        {/* Gradiente Inferior na Imagem */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 pointer-events-none" />
        
        <div className="absolute bottom-3 left-3 right-3 text-white flex items-center gap-1 text-xs font-medium">
          <MapPin size={14} className="text-[var(--color-secondary)] shrink-0" />
          <span className="truncate">{imovel.localizacao}</span>
        </div>
      </div>

      {/* Conteúdo do Imóvel */}
      <div className="p-5 flex flex-col flex-grow justify-between bg-white">
        <div>
          <h3 className="text-lg font-bold text-[var(--color-primary)] group-hover:text-[var(--color-tertiary)] transition-colors line-clamp-1">
            {imovel.titulo}
          </h3>
          <p className="text-xs text-[var(--color-on-surface-variant)] mt-1 line-clamp-1">
            {imovel.subtitulo}
          </p>
          <p className="text-sm text-gray-600 mt-2.5 line-clamp-2 leading-relaxed">
            {imovel.descricao}
          </p>
        </div>

        {/* Especificações Técnicas (Icons Electric Blue #007BFF) */}
        <div className="mt-5 pt-4 border-t border-[var(--color-surface-container)] grid grid-cols-4 gap-2 text-center">
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1 text-[var(--color-tertiary)] font-semibold text-xs">
              <Bed size={15} />
              <span>{imovel.quartos}</span>
            </div>
            <span className="text-[10px] text-[var(--color-on-surface-variant)] uppercase tracking-wider mt-0.5">Quartos</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1 text-[var(--color-tertiary)] font-semibold text-xs">
              <Bath size={15} />
              <span>{imovel.banheiros}</span>
            </div>
            <span className="text-[10px] text-[var(--color-on-surface-variant)] uppercase tracking-wider mt-0.5">Banhos</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1 text-[var(--color-tertiary)] font-semibold text-xs">
              <Car size={15} />
              <span>{imovel.vagas}</span>
            </div>
            <span className="text-[10px] text-[var(--color-on-surface-variant)] uppercase tracking-wider mt-0.5">Vagas</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1 text-[var(--color-tertiary)] font-semibold text-xs">
              <Maximize2 size={15} />
              <span>{imovel.area}m²</span>
            </div>
            <span className="text-[10px] text-[var(--color-on-surface-variant)] uppercase tracking-wider mt-0.5">Área</span>
          </div>
        </div>

        {/* Preço e Ação */}
        <div className="mt-5 pt-4 flex items-center justify-between">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-[var(--color-on-surface-variant)] block">Valor de Investimento</span>
            <span className="text-xl font-bold text-[var(--color-primary)]">{imovel.preco}</span>
          </div>

          <Botao texto="Detalhes" variante="outline" tamanho="sm" />
        </div>
      </div>
    </article>
  );
};
