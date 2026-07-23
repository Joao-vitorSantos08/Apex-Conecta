import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Search, MapPin, Building, BedDouble, Bath, Car, Maximize, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { catalogoImoveis } from '../servicos/dadosImoveis';

export const CatalogoImoveis = () => {
  // Estados para Filtros
  const [finalidade, setFinalidade] = useState('Comprar');
  const [bairro, setBairro] = useState('');
  const [quartos, setQuartos] = useState('Todos');
  const [vagas, setVagas] = useState('Todos');
  const [precoMax, setPrecoMax] = useState(4000000); // Preço máximo de 4 Milhões como solicitado

  // Estados para Paginação e Exibição
  const [paginaAtual, setPaginaAtual] = useState(1);
  const [itensPorPagina, setItensPorPagina] = useState(12);

  // Lógica de Filtros Dinâmicos
  const imoveisFiltrados = useMemo(() => {
    return catalogoImoveis.filter((imovel) => {
      // 1. Filtrar por Finalidade (Comprar)
      if (finalidade && imovel.finalidade !== finalidade) return false;

      // 2. Filtrar por Bairro (Busca textual)
      if (bairro && !imovel.bairro.toLowerCase().includes(bairro.toLowerCase())) return false;

      // 3. Filtrar por Quartos
      if (quartos !== 'Todos') {
        const numQuartos = parseInt(quartos);
        if (numQuartos === 4) {
          if (imovel.quartos < 4) return false;
        } else if (imovel.quartos !== numQuartos) {
          return false;
        }
      }

      // 4. Filtrar por Vagas
      if (vagas !== 'Todos') {
        const numVagas = parseInt(vagas);
        if (numVagas === 4) {
          if (imovel.vagas < 4) return false;
        } else if (imovel.vagas !== numVagas) {
          return false;
        }
      }

      // 5. Filtrar por Faixa de Preço (Máximo de 4 Milhões)
      if (imovel.precoVal > precoMax) return false;

      return true;
    });
  }, [finalidade, bairro, quartos, vagas, precoMax]);

  // Paginação dos Imóveis
  const totalPaginas = Math.ceil(imoveisFiltrados.length / itensPorPagina) || 1;
  
  const imoveisPaginados = useMemo(() => {
    const inicio = (paginaAtual - 1) * itensPorPagina;
    return imoveisFiltrados.slice(inicio, inicio + itensPorPagina);
  }, [imoveisFiltrados, paginaAtual, itensPorPagina]);

  const handleProximaPagina = () => {
    if (paginaAtual < totalPaginas) setPaginaAtual(paginaAtual + 1);
  };

  const handlePaginaAnterior = () => {
    if (paginaAtual > 1) setPaginaAtual(paginaAtual - 1);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 antialiased flex flex-col justify-between selection:bg-[#00D1B2] selection:text-white">
      
      {/* HEADER IDÊNTICO AO STITCH */}
      <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50">
        <div className="max-w-[1280px] mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 cursor-pointer">
            <div className="w-9 h-9 rounded-lg bg-[#0A2540] text-[#00D1B2] flex items-center justify-center font-black text-xl tracking-tighter">
              A
            </div>
            <span className="text-xl font-bold tracking-tight text-[#0A2540]">
              Apex <span className="font-extrabold text-[#0A2540]">Conecta</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-700">
            <Link to="/" className="hover:text-[#0A2540] transition-colors">Home</Link>
            <Link to="/imoveis" className="text-[#0A2540] font-bold border-b-2 border-[#0A2540] pb-1">Imóveis</Link>
            <Link to="/contato" className="hover:text-[#0A2540] transition-colors">Contato</Link>
            <Link to="/sobre" className="hover:text-[#0A2540] transition-colors">Sobre nós</Link>
          </nav>

          <Link to="/anunciar" className="px-6 py-2.5 bg-[#0A2540] hover:bg-[#06182b] text-white text-xs font-bold rounded-full transition-all duration-200 shadow-md inline-flex items-center">
            Anunciar Imóvel
          </Link>
        </div>
      </header>

      {/* PAINEL DE FILTRAGEM (EXATAMENTE COMO O STITCH DA IMAGEM) */}
      <section className="bg-white border-b border-gray-100 py-6 shadow-sm">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
            
            {/* 1. Finalidade */}
            <div className="lg:col-span-2">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                Finalidade
              </label>
              <select
                value={finalidade}
                onChange={(e) => {
                  setFinalidade(e.target.value);
                  setPaginaAtual(1);
                }}
                className="w-full bg-slate-50 border border-gray-200 rounded-lg py-2.5 px-3 text-sm focus:outline-none focus:border-[#0A2540] cursor-pointer"
              >
                <option value="Comprar">Comprar</option>
                <option value="Alugar">Alugar</option>
              </select>
            </div>

            {/* 2. Bairro */}
            <div className="lg:col-span-3">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                Bairro
              </label>
              <div className="relative">
                <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Ex: Pinheiros, Moema..."
                  value={bairro}
                  onChange={(e) => {
                    setBairro(e.target.value);
                    setPaginaAtual(1);
                  }}
                  className="w-full bg-slate-50 border border-gray-200 rounded-lg py-2.5 pl-9 pr-3 text-sm focus:outline-none focus:border-[#0A2540]"
                />
              </div>
            </div>

            {/* 3. Quartos */}
            <div className="lg:col-span-2">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                Quartos
              </label>
              <select
                value={quartos}
                onChange={(e) => {
                  setQuartos(e.target.value);
                  setPaginaAtual(1);
                }}
                className="w-full bg-slate-50 border border-gray-200 rounded-lg py-2.5 px-3 text-sm focus:outline-none focus:border-[#0A2540] cursor-pointer"
              >
                <option value="Todos">Todos</option>
                <option value="1">1 Quarto</option>
                <option value="2">2 Quartos</option>
                <option value="3">3 Quartos</option>
                <option value="4">4+ Quartos</option>
              </select>
            </div>

            {/* 4. Vagas */}
            <div className="lg:col-span-2">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                Vagas
              </label>
              <select
                value={vagas}
                onChange={(e) => {
                  setVagas(e.target.value);
                  setPaginaAtual(1);
                }}
                className="w-full bg-slate-50 border border-gray-200 rounded-lg py-2.5 px-3 text-sm focus:outline-none focus:border-[#0A2540] cursor-pointer"
              >
                <option value="Todos">Todas</option>
                <option value="1">1 Vaga</option>
                <option value="2">2 Vagas</option>
                <option value="3">3 Vagas</option>
                <option value="4">4+ Vagas</option>
              </select>
            </div>

            {/* 5. Faixa de Preço (Máximo 4M) */}
            <div className="lg:col-span-3">
              <div className="flex justify-between items-center mb-1">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400">
                  Preço Max:
                </label>
                <span className="text-xs font-bold text-[#0A2540]">
                  R$ {(precoMax / 1000000).toFixed(1)}M
                </span>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min="500000"
                  max="4000000"
                  step="100000"
                  value={precoMax}
                  onChange={(e) => {
                    setPrecoMax(Number(e.target.value));
                    setPaginaAtual(1);
                  }}
                  className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#0A2540]"
                />
                <button
                  type="button"
                  className="w-8 h-8 rounded bg-[#0A2540] flex items-center justify-center text-white hover:bg-[#06182b] transition-colors shrink-0 cursor-pointer"
                >
                  <Search size={16} />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CONTEÚDO DO CATÁLOGO */}
      <main className="max-w-[1280px] mx-auto px-6 py-8 flex-grow w-full">
        {/* Contador e Ordenação */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-2">
          <p className="text-sm text-gray-600">
            Foram encontrados <span className="font-bold text-[#0A2540]">{imoveisFiltrados.length} imóveis</span> disponíveis nesta região.
          </p>
          <div className="text-xs font-medium text-gray-500">
            Ordenar por: <span className="font-bold text-[#0A2540] cursor-pointer">Relevância</span>
          </div>
        </div>

        {/* Grid de Imóveis (Cartões Minimalistas com Fotos do Stitch) */}
        {imoveisPaginados.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {imoveisPaginados.map((imovel) => (
              <div
                key={imovel.id}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col justify-between"
              >
                {/* Imagem */}
                <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
                  <img
                    src={imovel.imagem}
                    alt={imovel.titulo}
                    className="w-full h-full object-cover"
                  />
                  {/* Badge superior */}
                  <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-slate-800 text-[9px] font-extrabold uppercase px-2 py-0.5 rounded tracking-wider">
                    {imovel.tags[0]}
                  </span>
                </div>

                {/* Conteúdo */}
                <div className="p-4 flex-grow flex flex-col justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-[11px] text-gray-400 font-semibold uppercase tracking-wider">
                      <MapPin size={12} className="text-[#00D1B2]" />
                      <span>{imovel.localizacao}</span>
                    </div>
                    <h3 className="font-bold text-slate-850 text-base leading-tight truncate">
                      {imovel.titulo}
                    </h3>
                  </div>

                  {/* Detalhes Técnicos de Linha */}
                  <div className="flex items-center gap-4 text-xs text-gray-400 py-3 my-2 border-y border-gray-50">
                    <div className="flex items-center gap-1">
                      <BedDouble size={14} className="text-gray-400" />
                      <span>{imovel.quartos}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Bath size={14} className="text-gray-400" />
                      <span>{imovel.banheiros}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Maximize size={14} className="text-gray-400" />
                      <span>{imovel.area}m²</span>
                    </div>
                  </div>

                  {/* Preço e Botão */}
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-base font-extrabold text-[#0A2540]">
                      {imovel.preco}
                    </span>
                    <Link to={`/imovel/${imovel.id}`} className="px-3.5 py-1.5 bg-[#0A2540] hover:bg-[#06182b] text-white text-xs font-bold rounded transition-colors cursor-pointer inline-flex items-center">
                      Ver Detalhes
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-xl border border-gray-100 shadow-sm">
            <p className="text-gray-500 text-sm">Nenhum imóvel corresponde aos filtros selecionados.</p>
            <button
              onClick={() => {
                setBairro('');
                setQuartos('Todos');
                setVagas('Todos');
                setPrecoMax(4000000);
              }}
              className="mt-4 text-[#00D1B2] font-semibold text-xs underline cursor-pointer"
            >
              Limpar Filtros
            </button>
          </div>
        )}

        {/* ELEMENTO DE CARREGAMENTO & PAGINAÇÃO (EXATAMENTE COMO NA FOTO) */}
        <div className="mt-14 flex flex-col items-center gap-6">
          {/* Caixa de Carregamento */}
          <div className="bg-slate-100 hover:bg-slate-200/80 transition-colors px-6 py-3.5 rounded-xl flex items-center justify-between text-xs font-bold text-slate-700 w-full max-w-sm border border-slate-200/50 cursor-pointer">
            <span>Carregar Mais Imóveis</span>
            <span className="text-slate-400 font-medium">
              (Exibindo {imoveisPaginados.length} de {imoveisFiltrados.length})
            </span>
            <ChevronRight size={14} className="rotate-90 text-slate-500" />
          </div>

          {/* Números da Paginação */}
          <div className="flex items-center gap-2.5 text-sm font-semibold text-gray-500">
            <button
              onClick={handlePaginaAnterior}
              disabled={paginaAtual === 1}
              className={`flex items-center gap-1 cursor-pointer transition-colors ${
                paginaAtual === 1 ? 'opacity-40 cursor-not-allowed' : 'hover:text-[#0A2540]'
              }`}
            >
              <ChevronLeft size={16} />
              <span>Anterior</span>
            </button>

            {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                onClick={() => setPaginaAtual(num)}
                className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
                  paginaAtual === num
                    ? 'bg-[#0A2540] text-white shadow-md'
                    : 'hover:bg-slate-200 text-gray-600'
                }`}
              >
                {num}
              </button>
            ))}

            <button
              onClick={handleProximaPagina}
              disabled={paginaAtual === totalPaginas}
              className={`flex items-center gap-1 cursor-pointer transition-colors ${
                paginaAtual === totalPaginas ? 'opacity-40 cursor-not-allowed' : 'hover:text-[#0A2540]'
              }`}
            >
              <span>Próximo</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </main>

      {/* RODAPÉ DO CATÁLOGO */}
      <footer className="bg-[#0A2540] text-white py-12 border-t border-white/5">
        <div className="max-w-[1280px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <div className="space-y-1">
            <span className="font-bold text-sm block">Apex Conecta Imóveis</span>
            <p className="text-gray-400">Excelência em intermediação imobiliária de alto padrão.</p>
          </div>
          <div className="flex gap-6 text-gray-300">
            <a href="#" className="hover:underline">Trabalhe Conosco</a>
            <a href="#" className="hover:underline">Políticas de Privacidade</a>
          </div>
        </div>
      </footer>

    </div>
  );
};
