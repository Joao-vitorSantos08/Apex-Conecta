import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, MapPin, ArrowUpRight } from 'lucide-react';

// Dados dos cards do carrossel "Nossas Coleções" fiéis à imagem do Stitch
const colecoesImoveis = [
  {
    id: 1,
    titulo: "Residencial Penthouse Sky",
    localizacao: "Moema, São Paulo",
    preco: "R$ 4.200.000",
    imagem: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    tags: ["COBERTURA", "VENDA"]
  },
  {
    id: 2,
    titulo: "Modern House Alphaville",
    localizacao: "Alphaville, Barueri",
    preco: "R$ 8.900.000",
    imagem: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
    tags: ["MANDATO", "VENDA"]
  },
  {
    id: 3,
    titulo: "Loft Urbano Itaim",
    localizacao: "Itaim Bibi, São Paulo",
    preco: "R$ 12.500/mês",
    imagem: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80",
    tags: ["LOFT", "ALUGUEL"]
  },
  {
    id: 4,
    titulo: "Villa Jardins Horizon",
    localizacao: "Jardins, São Paulo",
    preco: "R$ 11.800.000",
    imagem: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
    tags: ["MANSÃO", "VENDA"]
  }
];

export const PaginaInicial = () => {
  const [indiceCarrossel, setIndiceCarrossel] = useState(0);

  const carrosselAnterior = () => {
    setIndiceCarrossel((prev) => (prev === 0 ? colecoesImoveis.length - 3 : prev - 1));
  };

  const carrosselProximo = () => {
    setIndiceCarrossel((prev) => (prev >= colecoesImoveis.length - 3 ? 0 : prev + 1));
  };

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-slate-900 antialiased selection:bg-[#00D1B2] selection:text-white">
      
      {/* 1. NAVBAR SUPERIOR (EXATAMENTE IGUAL À IMAGEM DO STITCH) */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-[1280px] mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Logo Apex Conecta */}
          <Link to="/" className="flex items-center gap-2 cursor-pointer">
            <div className="w-9 h-9 rounded-lg bg-[#0A2540] text-[#00D1B2] flex items-center justify-center font-black text-xl tracking-tighter">
              A
            </div>
            <span className="text-xl font-bold tracking-tight text-[#0A2540]">
              Apex <span className="font-extrabold text-[#0A2540]">Conecta</span>
            </span>
          </Link>

          {/* Links Centrais de Navegação */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-700">
            <Link to="/" className="text-[#0A2540] font-bold border-b-2 border-[#0A2540] pb-1">Home</Link>
            <Link to="/imoveis" className="hover:text-[#0A2540] transition-colors">Imóveis</Link>
            <Link to="/sobre" className="hover:text-[#0A2540] transition-colors">Sobre nós</Link>
            <Link to="/contato" className="hover:text-[#0A2540] transition-colors">Contato</Link>
          </nav>

          {/* Botão Anunciar Imóvel (Pill Shape Deep Navy) */}
          <Link to="/anunciar" className="px-6 py-2.5 bg-[#0A2540] hover:bg-[#06182b] text-white text-xs font-bold rounded-full transition-all duration-200 shadow-md active:scale-95 cursor-pointer inline-flex items-center">
            Anunciar Imóvel
          </Link>
        </div>
      </header>

      {/* 2. HERO SECTION COM CARD ARREDONDADO FLUTUANTE (HOME PREMIUM REDESENHADA) */}
      <section className="max-w-[1280px] mx-auto px-6 pt-6 pb-2">
        <div className="relative overflow-hidden rounded-[32px] min-h-[60vh] sm:min-h-[70vh] flex flex-col items-center justify-center text-center text-white px-6 shadow-xl border border-gray-100/10">
          {/* Background Imersivo com Overlay Escuro */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=90"
              alt="Apex Conecta Luxury Interior"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>

          {/* Conteúdo Centralizado */}
          <div className="relative z-10 max-w-3xl mx-auto space-y-6 flex flex-col items-center">
            <span className="text-xs uppercase tracking-widest text-[#00D1B2] font-bold">
              EXCELÊNCIA IMOBILIÁRIA
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight max-w-2xl">
              O Imóvel Perfeito para o Seu Momento de Vida
            </h1>

            <div className="pt-2">
              <Link to="/imoveis" className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-[#0A2540] hover:bg-gray-100 font-bold text-sm rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-pointer">
                <span>Explorar Coleções</span>
                <ChevronRight size={16} className="text-[#00D1B2]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SEÇÃO NOSSAS COLEÇÕES COM CARROSSEL INTERATIVO (EXATAMENTE COMO NO STITCH) */}
      <section id="colecoes" className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          
          {/* Cabeçalho das Coleções + Controles do Carrossel */}
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-extrabold text-[#0A2540] tracking-tight">
                Nossas Coleções
              </h2>
              <p className="text-xs text-gray-500 mt-1 max-w-lg">
                Uma seleção exclusiva dos melhores imóveis disponíveis nas regiões mais valorizadas de SP e Barueri.
              </p>
            </div>

            {/* Botões do Carrossel (Setas Circular Mint Green / Grey) */}
            <div className="flex items-center gap-3">
              <button
                onClick={carrosselAnterior}
                aria-label="Anterior"
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer active:scale-90"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={carrosselProximo}
                aria-label="Próximo"
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer active:scale-90"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Grid/Carrossel de Imóveis (3 Cards por Visão) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {colecoesImoveis.slice(indiceCarrossel, indiceCarrossel + 3).map((imovel) => (
              <Link
                key={imovel.id}
                to={`/imovel/${imovel.id}`}
                className="group relative rounded-2xl overflow-hidden aspect-[4/5] shadow-lg cursor-pointer transform transition-all duration-300 hover:-translate-y-1.5 block"
              >
                {/* Imagem de Fundo do Card */}
                <img
                  src={imovel.imagem}
                  alt={imovel.titulo}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay Escuro com Gradiente na Imagem */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Badges no Canto Superior Esquerdo */}
                <div className="absolute top-4 left-4 flex gap-1.5 z-10">
                  {imovel.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className={`px-2.5 py-1 text-[10px] font-extrabold uppercase rounded-md tracking-wider ${
                        tag === 'VENDA' || tag === 'ALUGUEL'
                          ? 'bg-white/20 backdrop-blur-md text-white'
                          : 'bg-[#00D1B2] text-white'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Informações Inferiores sobre a Imagem */}
                <div className="absolute bottom-5 left-5 right-5 text-white z-10 space-y-1.5">
                  <h3 className="text-xl font-bold tracking-tight group-hover:text-[#00D1B2] transition-colors">
                    {imovel.titulo}
                  </h3>

                  <div className="flex items-center gap-1 text-xs text-gray-300">
                    <MapPin size={14} className="text-[#00D1B2]" />
                    <span>{imovel.localizacao}</span>
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <span className="text-lg font-extrabold text-[#00D1B2]">
                      {imovel.preco}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-[#00D1B2] transition-colors">
                      <ArrowUpRight size={18} />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* 4. SEÇÃO INSTITUCIONAL DEEP NAVY (ESPECIALISTAS EM REALIZAR SONHOS) */}
      <section id="sobre" className="py-24 bg-[#0A2540] text-white relative overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Texto & Estatísticas no Lado Esquerdo */}
            <div className="lg:col-span-6 space-y-8">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-snug">
                Especialistas em realizar sonhos de alto padrão.
              </h2>

              <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-lg">
                Com anos de experiência no mercado de São Paulo e Barueri, a Apex conecta você com segurança e transparência em cada etapa da sua jornada.
              </p>

              {/* Números de Impacto (Estatísticas Mint Green) */}
              <div className="grid grid-cols-2 gap-8 pt-4 border-t border-white/10">
                <div>
                  <span className="text-4xl sm:text-5xl font-extrabold text-[#00D1B2] tracking-tight block">
                    +1500
                  </span>
                  <span className="text-xs uppercase tracking-widest text-gray-300 font-semibold mt-1 block">
                    SONHOS REALIZADOS
                  </span>
                </div>

                <div>
                  <span className="text-4xl sm:text-5xl font-extrabold text-[#00D1B2] tracking-tight block">
                    98%
                  </span>
                  <span className="text-xs uppercase tracking-widest text-gray-300 font-semibold mt-1 block">
                    SATISFAÇÃO
                  </span>
                </div>
              </div>
            </div>

            {/* Imagem Arquitetônica com Arredondamento Assimétrico e Inclinação Premium */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="relative rounded-[32px] overflow-hidden shadow-2xl max-w-md w-full aspect-[4/3] border border-white/10 transform rotate-[-3deg] hover:rotate-0 transition-transform duration-500">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80"
                  alt="Apex Conecta Especialistas"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. RODAPÉ DEEP NAVY (EXATAMENTE IGUAL À IMAGEM DO STITCH) */}
      <footer className="bg-[#0A2540] text-white border-t border-white/10 pt-16 pb-10">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12">
            
            {/* Coluna 1: Marca & Descrição */}
            <div className="space-y-4 md:col-span-2">
              <span className="text-xl font-bold tracking-tight text-white block">
                Apex Conecta
              </span>
              <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
                Uma imobiliária focada no mercado imobiliário de luxo, conectando pessoas aos melhores endereços de São Paulo e Região.
              </p>
              {/* Ícones de Redes Sociais */}
              <div className="flex gap-3 pt-2">
                <a href="#" aria-label="Facebook" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#00D1B2] transition-colors">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                  </svg>
                </a>
                <a href="#" aria-label="Instagram" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#00D1B2] transition-colors">
                  <svg className="w-4 h-4 stroke-current fill-none stroke-2" viewBox="0 0 24 24">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Coluna 2: Navegação */}
            <div>
              <h4 className="text-xs uppercase tracking-widest font-bold text-gray-400 mb-4">
                Navegação
              </h4>
              <ul className="space-y-2.5 text-xs text-gray-300 font-medium">
                <li><Link to="/" className="hover:text-[#00D1B2] transition-colors">Home</Link></li>
                <li><Link to="/imoveis" className="hover:text-[#00D1B2] transition-colors">Imóveis</Link></li>
                <li><Link to="/contato" className="hover:text-[#00D1B2] transition-colors">Contato</Link></li>
                <li><Link to="/sobre" className="hover:text-[#00D1B2] transition-colors">Sobre Nós</Link></li>
              </ul>
            </div>

            {/* Coluna 3: Links */}
            <div>
              <h4 className="text-xs uppercase tracking-widest font-bold text-gray-400 mb-4">
                Links
              </h4>
              <ul className="space-y-2.5 text-xs text-gray-300 font-medium">
                <li><a href="#" className="hover:text-[#00D1B2] transition-colors">Trabalhe conosco</a></li>
                <li><a href="#" className="hover:text-[#00D1B2] transition-colors">Política de Privacidade</a></li>
              </ul>
            </div>

          </div>

          {/* Linha Inferior com Copyright */}
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-[11px] text-gray-500 gap-2">
            <p>© 2026 Apex Conecta Imóveis. Todos os direitos reservados.</p>
            <p>Design original do Google Stitch</p>
          </div>
        </div>
      </footer>

    </div>
  );
};
