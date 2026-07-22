import React, { useState } from 'react';
import { Search, MapPin, Building2, SlidersHorizontal } from 'lucide-react';
import { Botao } from '../comuns/Botao';

/**
 * Componente FiltroDeBusca com abas de Comprar / Alugar.
 */
export const FiltroDeBusca = ({ onBuscar }) => {
  const [tipoOperacao, setTipoOperacao] = useState('comprar');
  const [localizacao, setLocalizacao] = useState('');
  const [tipoImovel, setTipoImovel] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onBuscar) {
      onBuscar({ tipoOperacao, localizacao, tipoImovel });
    }
  };

  return (
    <div className="bg-white/95 backdrop-blur-md rounded-xl p-4 md:p-6 shadow-2xl border border-white/20 max-w-4xl mx-auto">
      {/* Abas Superior */}
      <div className="flex gap-2 mb-4 border-b border-gray-100 pb-3">
        <button
          type="button"
          onClick={() => setTipoOperacao('comprar')}
          className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
            tipoOperacao === 'comprar'
              ? 'bg-[var(--color-primary)] text-white shadow-sm'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          Comprar
        </button>
        <button
          type="button"
          onClick={() => setTipoOperacao('alugar')}
          className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
            tipoOperacao === 'alugar'
              ? 'bg-[var(--color-primary)] text-white shadow-sm'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          Alugar
        </button>
      </div>

      {/* Formulário de Busca */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        {/* Campo Localização */}
        <div className="md:col-span-5 relative">
          <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
            Localização
          </label>
          <div className="relative">
            <MapPin size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Ex: Alphaville, Jardins, Barueri..."
              value={localizacao}
              onChange={(e) => setLocalizacao(e.target.value)}
              className="w-full pl-10 pr-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[var(--color-tertiary)] focus:bg-white transition-colors"
            />
          </div>
        </div>

        {/* Campo Tipo de Imóvel */}
        <div className="md:col-span-4 relative">
          <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
            Tipo de Imóvel
          </label>
          <div className="relative">
            <Building2 size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <select
              value={tipoImovel}
              onChange={(e) => setTipoImovel(e.target.value)}
              className="w-full pl-10 pr-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[var(--color-tertiary)] focus:bg-white transition-colors appearance-none cursor-pointer"
            >
              <option value="">Todos os Tipos</option>
              <option value="mansao">Mansões e Casas</option>
              <option value="cobertura">Coberturas & Penthouse</option>
              <option value="apartamento">Apartamentos de Luxo</option>
              <option value="terreno">Terrenos em Condomínio</option>
            </select>
          </div>
        </div>

        {/* Botão de Busca */}
        <div className="md:col-span-3 flex items-end h-full pt-4 md:pt-0">
          <Botao
            type="submit"
            texto="Buscar Imóveis"
            variante="primario"
            tamanho="lg"
            iconeEsquerda={<Search size={18} />}
            className="w-full h-[42px] mt-[19px]"
          />
        </div>
      </form>
    </div>
  );
};
