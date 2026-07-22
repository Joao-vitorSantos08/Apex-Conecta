import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Share2, Heart, MapPin, ChevronLeft, ChevronRight, Phone, MessageSquare, Shield, HelpCircle } from 'lucide-react';
import { catalogoImoveis } from '../servicos/dadosImoveis';

export const DetalhesImovel = () => {
  const { id } = useParams();
  const [salvo, setSalvo] = useState(false);
  const [imagemAtivaIdx, setImagemAtivaIdx] = useState(0);

  // Buscar imóvel pelo id ou usar a Penthouse Vista Maravilhosa de Alphaville (ID 200) como padrão
  const imovel = catalogoImoveis.find((item) => item.id === Number(id)) || catalogoImoveis.find((item) => item.id === 200);

  const imagens = imovel.imagensCarrossel || [
    imovel.imagem,
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80"
  ];

  const handleProximaImg = () => {
    setImagemAtivaIdx((prev) => (prev === imagens.length - 1 ? 0 : prev + 1));
  };

  const handleAnteriorImg = () => {
    setImagemAtivaIdx((prev) => (prev === 0 ? imagens.length - 1 : prev - 1));
  };

  // Mapeamento dos nomes de comodidades para as classes/ícones correspondentes
  const comodidadesIcones = {
    "Gym": "💪",
    "Pool": "🏊",
    "Pet Place": "🐾",
    "Coworking": "💻",
    "24h Security": "🛡️",
    "Party Room": "🎉",
    "BBQ": "🍖",
    "3 Vagas": "🚗"
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 antialiased flex flex-col justify-between selection:bg-[#00D1B2] selection:text-white">
      
      {/* HEADER COERENTE COM STITCH */}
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
            <Link to="/imoveis" className="hover:text-[#0A2540] transition-colors">Imóveis</Link>
            <a href="#" className="hover:text-[#0A2540] transition-colors">Contato</a>
            <a href="#" className="hover:text-[#0A2540] transition-colors">Sobre nós</a>
          </nav>

          <Link to="/imoveis" className="px-6 py-2.5 bg-[#0A2540] hover:bg-[#06182b] text-white text-xs font-bold rounded-full transition-all duration-200 shadow-md">
            Anunciar Imóvel
          </Link>
        </div>
      </header>

      {/* ÁREA PRINCIPAL DOS DETALHES */}
      <main className="max-w-[1280px] mx-auto px-6 py-8 flex-grow w-full space-y-6">
        
        {/* BREADCRUMBS (CAMINHO DE NAVEGAÇÃO) */}
        <div className="flex items-center gap-2 text-xs font-bold text-gray-400">
          <Link to="/imoveis" className="hover:text-[#0a2540] transition-colors">{imovel.finalidade || "Comprar"}</Link>
          <span>&gt;</span>
          <Link to="/imoveis" className="hover:text-[#0a2540] transition-colors">{imovel.tipo || "Apartamentos"}</Link>
          <span>&gt;</span>
          <span className="text-[#0a2540] truncate">{imovel.localizacao}</span>
        </div>

        {/* CABEÇALHO DO IMÓVEL (TÍTULO E AÇÕES) */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0a2540] tracking-tight">
              {imovel.titulo}
            </h1>
            <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
              <MapPin size={15} className="text-[#00D1B2]" />
              <span>{imovel.endereco || "Alameda Rio Negro, 1030 - Alphaville Industrial, Barueri - SP"}</span>
            </div>
          </div>

          {/* Botões de Ação (Favoritar & Compartilhar) */}
          <div className="flex items-center gap-2.5">
            <button className="w-10 h-10 rounded-full border border-gray-200 hover:bg-slate-100 flex items-center justify-center text-gray-600 transition-colors cursor-pointer">
              <Share2 size={18} />
            </button>
            <button
              onClick={() => setSalvo(!salvo)}
              className="w-10 h-10 rounded-full border border-gray-200 hover:bg-slate-100 flex items-center justify-center transition-colors cursor-pointer"
            >
              <Heart size={18} className={salvo ? "fill-red-500 text-red-500 border-none" : "text-gray-600"} />
            </button>
          </div>
        </div>

        {/* CONTAINER DA GALERIA E COLUNA LATERAL DE VALORES */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* GALERIA DE IMAGENS (LADO ESQUERDO) */}
          <div className="lg:col-span-8 space-y-4">
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-sm bg-black group">
              {/* Imagem Principal */}
              <img
                src={imagens[imagemAtivaIdx]}
                alt="Propriedade de Luxo"
                className="w-full h-full object-cover transition-all duration-300"
              />

              {/* Botão Tour Virtual */}
              <div className="absolute top-4 right-4 z-10">
                <button className="px-4 py-2 bg-white/90 backdrop-blur-md hover:bg-white text-slate-800 text-xs font-bold rounded-lg shadow-md flex items-center gap-1.5 transition-all cursor-pointer">
                  <span>💫</span>
                  <span>TOUR VIRTUAL</span>
                </button>
              </div>

              {/* Setas Laterais */}
              <button
                onClick={handleAnteriorImg}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-slate-800 flex items-center justify-center shadow-md active:scale-90 transition-transform cursor-pointer opacity-0 group-hover:opacity-100"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                onClick={handleProximaImg}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-slate-800 flex items-center justify-center shadow-md active:scale-90 transition-transform cursor-pointer opacity-0 group-hover:opacity-100"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            {/* Seletores de Miniaturas inferiores (Sala, Quartos, Cozinha, Varanda) */}
            <div className="grid grid-cols-4 gap-3">
              {imagens.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setImagemAtivaIdx(idx)}
                  className={`relative aspect-[16/10] rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                    imagemAtivaIdx === idx ? 'border-[#00D1B2] scale-[1.02] shadow-sm' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={imgUrl} alt="Miniatura Imóvel" className="w-full h-full object-cover" />
                  <div className="absolute bottom-2 left-2 right-2 bg-black/60 backdrop-blur-sm text-[10px] text-white py-0.5 rounded text-center uppercase tracking-wider font-semibold">
                    {idx === 0 ? "Sala" : idx === 1 ? "Quartos" : idx === 2 ? "Cozinha" : "Varanda"}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* PAINEL DE VALORES E AGENDAMENTO (COLUNA LATERAL) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Bloco de Agendamento e Valores */}
            <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 space-y-6">
              
              {/* Valor de Venda */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 block">
                  VALOR DE VENDA
                </span>
                <span className="text-3xl font-extrabold text-[#0a2540] tracking-tight block">
                  {imovel.precoVal ? imovel.preco : "R$ 4.850.000"}
                </span>
                <div className="flex justify-between text-xs text-gray-500 font-semibold pt-1">
                  <span>Condomínio: {imovel.condominio || "R$ 1.800"}</span>
                  <span>IPTU: {imovel.iptu || "R$ 620/mês"}</span>
                </div>
              </div>

              <div className="h-px bg-gray-100" />

              {/* Valor de Locação */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 block">
                  VALOR DE LOCAÇÃO
                </span>
                <span className="text-xl font-bold text-[#0a2540] tracking-tight block">
                  {imovel.locacao || "R$ 15.000/mês"}
                </span>
                <div className="flex justify-between text-xs text-gray-500 font-semibold pt-1">
                  <span>Condomínio: {imovel.condominio || "R$ 1.800"}</span>
                  <span>IPTU: {imovel.iptu || "R$ 620/mês"}</span>
                </div>
              </div>

              {/* Botão de Agendar Visita (Tom Verde Escuro do Stitch) */}
              <div className="pt-2">
                <Link to="/agendamento" className="w-full py-3.5 bg-[#006B5A] hover:bg-[#005143] text-white font-bold text-sm rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md">
                  <span>📅</span>
                  <span>Agendar Visita Presencial</span>
                </Link>
              </div>

              {/* Canal de Atendimento Direto */}
              <div className="pt-2 flex items-center justify-between text-xs font-bold text-slate-600">
                <div className="flex items-center gap-1.5 hover:text-[#00D1B2] transition-colors cursor-pointer">
                  <MessageSquare size={16} className="text-[#00D1B2]" />
                  <span>WhatsApp</span>
                </div>
                <div className="flex items-center gap-1.5 hover:text-[#0a2540] transition-colors cursor-pointer">
                  <Phone size={16} />
                  <span>Ligar Agora</span>
                </div>
              </div>

              <div className="h-px bg-gray-100" />

              {/* Informações Seguras */}
              <div className="flex items-center justify-center gap-2 text-[10px] text-gray-400 font-semibold tracking-wider">
                <Shield size={14} className="text-[#00D1B2]" />
                <span>SUAS INFORMAÇÕES ESTÃO SEGURAS</span>
              </div>
            </div>

            {/* CARD DO CORRETOR ESPECIALISTA */}
            <div className="bg-[#0A2540] text-white rounded-2xl p-5 shadow-md flex items-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border border-white/20">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80"
                  alt="Ricardo Mendes"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-0.5">
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-[#00D1B2] block">
                  Corretor Especialista
                </span>
                <span className="text-base font-bold block">
                  Ricardo Mendes
                </span>
                <span className="text-xs text-gray-300 block">
                  Especialista em Alphaville
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* COMODIDADES E LAZER (ÍCONES CIRCULARES) */}
        <section className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100 space-y-6">
          <h3 className="text-xl font-bold text-[#0a2540]">
            Comodidades e Lazer
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {(imovel.comodidades || [
              { nome: "Gym", ativa: true },
              { nome: "Pool", ativa: true },
              { nome: "Pet Place", ativa: true },
              { nome: "Coworking", ativa: true },
              { nome: "24h Security", ativa: true },
              { nome: "Party Room", ativa: true },
              { nome: "BBQ", ativa: true },
              { nome: "3 Vagas", ativa: true }
            ]).map((comodidade, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#E6FBF7] text-[#006B5A] flex items-center justify-center text-lg shrink-0">
                  {comodidadesIcones[comodidade.nome] || "✨"}
                </div>
                <span className="text-xs font-bold text-[#0a2540]">{comodidade.nome}</span>
              </div>
            ))}
          </div>
        </section>

        {/* SOBRE O IMÓVEL */}
        <section className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100 space-y-4">
          <h3 className="text-xl font-bold text-[#0a2540]">
            Sobre o Imóvel
          </h3>
          <div className="text-sm text-gray-600 leading-relaxed space-y-4">
            <p>
              {imovel.descricao || "Exclusividade e sofisticação no coração de Alphaville. Este apartamento de alto padrão oferece uma vista panorâmica inigualável da região, com acabamentos em mármore importado, automação residencial completa e uma planta inteligente que prioriza o conforto e a privacidade dos moradores."}
            </p>
            <p>
              A área social integra o living à varanda gourmet de forma fluida, perfeita para receber convidados. São 3 suítes amplas, sendo a master com walk-in closet e banheiro com cube dupla.
            </p>
          </div>
        </section>

      </main>

      {/* RODAPÉ DO DETALHES */}
      <footer className="bg-[#0a2540] text-white py-12 border-t border-white/5">
        <div className="max-w-[1280px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <div className="space-y-1">
            <span className="font-bold text-sm block">Apex Conecta Imóveis</span>
            <p className="text-gray-400">© 2026 Apex Conecta Imóveis. CRECI Jurídico Nº 00.000-J. Todos os direitos reservados.</p>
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
