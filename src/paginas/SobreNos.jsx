import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, CheckCircle, Award } from 'lucide-react';

export const SobreNos = () => {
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
            <Link to="/imoveis" className="hover:text-[#0A2540] transition-colors">Imóveis</Link>
            <Link to="/contato" className="hover:text-[#0A2540] transition-colors">Contato</Link>
            <Link to="/sobre" className="text-[#0A2540] font-bold border-b-2 border-[#0A2540] pb-1">Sobre nós</Link>
          </nav>

          <Link to="/anunciar" className="px-6 py-2.5 bg-[#0A2540] hover:bg-[#06182b] text-white text-xs font-bold rounded-full transition-all duration-200 shadow-md">
            Anunciar Imóvel
          </Link>
        </div>
      </header>

      {/* HERO SECTION DA PÁGINA SOBRE NÓS */}
      <section className="relative min-h-[55vh] flex flex-col items-center justify-center text-center text-white px-6 overflow-hidden">
        {/* Background Imersivo com Overlay Escuro Gradiente */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=90"
            alt="Apex Conecta High-End Properties"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        {/* Conteúdo Centralizado */}
        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
          <span className="text-xs uppercase tracking-widest text-[#00D1B2] font-bold">
            QUEM SOMOS
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Conectamos você aos endereços mais exclusivos.
          </h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-xl mx-auto font-medium leading-relaxed">
            Especialistas em assessoria imobiliária de alto padrão em São Paulo e Barueri. Modernidade, eficiência e transparência em todas as nossas operações.
          </p>
          <div className="pt-2">
            <a href="#historia" className="inline-flex items-center gap-2 px-6 py-3 bg-[#006B5A] hover:bg-[#005143] text-white font-bold text-xs rounded shadow-lg transition-all cursor-pointer">
              Conheça Nossa História
            </a>
          </div>
        </div>
      </section>

      {/* HISTÓRIA E TRADIÇÃO */}
      <section id="historia" className="py-20 max-w-[1280px] mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Lado Esquerdo: Conteúdo */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#00D1B2]">
              NOSSA HISTÓRIA
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a2540] tracking-tight leading-snug">
              Excelência e tradição no mercado de luxo.
            </h2>
            <div className="text-sm text-gray-600 space-y-4 leading-relaxed font-semibold">
              <p>
                A Apex Conecta nasceu da necessidade de modernizar a experiência de compra, venda e locação de imóveis residenciais de alto padrão. Unimos tecnologia de ponta com um atendimento consultivo altamente personalizado para oferecer soluções eficientes e transparentes.
              </p>
              <p>
                Com forte atuação nas regiões da Zona Sul e Zona Oeste de São Paulo, além de Alphaville e Tamboré em Barueri, nossa equipe é formada por especialistas que dominam as nuances locais para ajudar você a encontrar o lar dos seus sonhos ou realizar ótimos investimentos.
              </p>
            </div>
          </div>

          {/* Lado Direito: Imagem Conceitual */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative rounded-[24px] overflow-hidden shadow-xl max-w-md w-full aspect-[4/3] border border-gray-200 bg-slate-100 flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
                alt="Apex Conecta Tradição"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </section>

      {/* SEÇÃO PILARES (DEEP NAVY COM ÍCONES VERDES DO STITCH) */}
      <section className="bg-[#0A2540] text-white py-20 border-y border-white/5">
        <div className="max-w-[1280px] mx-auto px-6 space-y-12">
          
          <div className="text-center space-y-2">
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Nossos Pilares
            </h3>
            <div className="w-12 h-1 bg-[#00D1B2] mx-auto rounded" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Pilar 1 */}
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-white/10 text-[#00D1B2] flex items-center justify-center text-lg">
                👑
              </div>
              <h4 className="font-bold text-lg">Exclusividade</h4>
              <p className="text-xs text-gray-300 leading-relaxed font-semibold max-w-xs">
                Tratamento VIP e acesso antecipado a portfólios fechados de imóveis luxuosos que não estão listados no mercado geral.
              </p>
            </div>

            {/* Pilar 2 */}
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-white/10 text-[#00D1B2] flex items-center justify-center text-lg">
                👁️
              </div>
              <h4 className="font-bold text-lg">Transparência</h4>
              <p className="text-xs text-gray-300 leading-relaxed font-semibold max-w-xs">
                Clareza absoluta em todas as etapas contratuais, sem taxas escondidas ou surpresas na negociação.
              </p>
            </div>

            {/* Pilar 3 */}
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-white/10 text-[#00D1B2] flex items-center justify-center text-lg">
                🏆
              </div>
              <h4 className="font-bold text-lg">Excelência</h4>
              <p className="text-xs text-gray-300 leading-relaxed font-semibold max-w-xs">
                Compromisso com o mais alto padrão de atendimento e agilidade, desde a triagem das propriedades até a entrega das chaves.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ESTATÍSTICAS DA MARCA */}
      <section className="bg-white py-16">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            
            <div className="space-y-1">
              <span className="text-4xl sm:text-5xl font-extrabold text-[#0a2540] tracking-tight block">
                850
              </span>
              <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest block">
                IMÓVEIS DE LUXO
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-4xl sm:text-5xl font-extrabold text-[#0a2540] tracking-tight block">
                12
              </span>
              <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest block">
                ANOS DE MERCADO
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-4xl sm:text-5xl font-extrabold text-[#00D1B2] tracking-tight block">
                98%
              </span>
              <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest block">
                SATISFAÇÃO
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-4xl sm:text-5xl font-extrabold text-[#0a2540] tracking-tight block">
                1500
              </span>
              <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest block">
                SONHOS REALIZADOS
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* CTA INFERIOR PRONTO PARA ENCONTRAR (FIEL AO STITCH) */}
      <section className="py-12 max-w-[1280px] mx-auto px-6 w-full">
        <div className="bg-slate-100/70 border border-slate-200/50 rounded-3xl p-8 sm:p-12 text-center space-y-6 max-w-4xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0a2540] tracking-tight">
            Pronto para encontrar seu próximo lar?
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 font-semibold max-w-lg mx-auto leading-relaxed">
            Consulte agora as opções disponíveis em nosso catálogo e agende uma visita presencial em menos de um minuto com um especialista.
          </p>
          <div className="pt-2">
            <Link to="/imoveis" className="inline-block px-8 py-3.5 bg-[#0a2540] hover:bg-[#06182b] text-white text-xs font-bold rounded-lg transition-colors shadow-md cursor-pointer">
              Falar com Especialistas
            </Link>
          </div>
        </div>
      </section>

      {/* RODAPÉ INTEGRADO */}
      <footer className="bg-[#0A2540] text-white py-12 border-t border-white/5">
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
