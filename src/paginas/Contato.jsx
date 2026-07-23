import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ChevronRight, CheckCircle, Send } from 'lucide-react';

export const Contato = () => {
  const [form, setForm] = useState({
    nome: '',
    email: '',
    telefone: '',
    mensagem: ''
  });
  const [erros, setErros] = useState({});
  const [enviado, setEnviado] = useState(false);
  const [carregando, setCarregando] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (erros[name]) {
      setErros((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validarFormulario = () => {
    const novosErros = {};
    if (!form.nome.trim()) novosErros.nome = 'Por favor, insira seu nome completo.';
    if (!form.email.trim()) {
      novosErros.email = 'O e-mail corporativo é obrigatório.';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      novosErros.email = 'Insira um formato de e-mail válido.';
    }
    if (!form.telefone.trim()) {
      novosErros.telefone = 'O telefone / WhatsApp é obrigatório.';
    }
    if (!form.mensagem.trim()) novosErros.mensagem = 'Escreva sua mensagem.';
    return novosErros;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errosValidacao = validarFormulario();
    if (Object.keys(errosValidacao).length > 0) {
      setErros(errosValidacao);
      return;
    }

    setCarregando(true);
    // Simula envio de formulário para API
    setTimeout(() => {
      setCarregando(false);
      setEnviado(true);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 antialiased flex flex-col justify-between selection:bg-[#00D1B2] selection:text-white">
      
      {/* 1. HEADER (STITCH COMPATÍVEL COM PÁGINAS EXISTENTES) */}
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
            <Link to="/sobre" className="hover:text-[#0A2540] transition-colors">Sobre nós</Link>
            <Link to="/contato" className="text-[#0a2540] font-bold border-b-2 border-[#0a2540] pb-1">Contato</Link>
          </nav>

          <Link to="/anunciar" className="px-6 py-2.5 bg-[#0A2540] hover:bg-[#06182b] text-white text-xs font-bold rounded-full transition-all duration-200 shadow-md">
            Anunciar Imóvel
          </Link>
        </div>
      </header>

      {/* 2. CONTEÚDO PRINCIPAL (HERO DE CONTATO + GRID EM 2 COLUNAS) */}
      <main className="flex-grow py-12 max-w-[1280px] mx-auto px-6 w-full space-y-12">
        
        {/* Títulos do Topo com Mensagens Personalizadas Exclusivas */}
        <div className="space-y-4 max-w-3xl">
          <span className="text-xs uppercase tracking-widest text-[#00D1B2] font-bold block">
            CONECTE-SE COM A EXCELÊNCIA
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0a2540] leading-tight">
            Sua jornada rumo ao extraordinário começa aqui.
          </h1>
          <p className="text-sm sm:text-base text-gray-500 max-w-2xl font-medium leading-relaxed">
            Seja para comprar, vender ou investir em São Paulo e Alphaville, nossa assessoria privée está pronta para desenhar a sua melhor estratégia.
          </p>
        </div>

        {/* Grid de 2 Colunas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Lado Esquerdo - Informações, Redes Sociais e Imagem da Torre */}
          <div className="lg:col-span-5 space-y-10">
            
            {/* Bloco de Informações */}
            <div className="space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#00D1B2] block">
                INFORMAÇÕES
              </span>
              
              <div className="space-y-5">
                {/* Escritório SP */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-[#00D1B2] shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0a2540] text-sm sm:text-base">Escritório São Paulo</h3>
                    <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-semibold">
                      Av. Brigadeiro Faria Lima, 3477<br />Itaim Bibi, São Paulo - SP
                    </p>
                  </div>
                </div>

                {/* Unidade Alphaville */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-[#00D1B2] shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0a2540] text-sm sm:text-base">Unidade Alphaville</h3>
                    <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-semibold">
                      Alameda Rio Negro, 161<br />Alphaville Industrial, Barueri - SP
                    </p>
                  </div>
                </div>

                {/* Canais de Atendimento */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-[#00D1B2] shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0a2540] text-sm sm:text-base">Atendimento</h3>
                    <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-semibold">
                      +55 (11) 93305-1786 (WhatsApp)<br />
                      <a href="mailto:contato@apexconecta.com.br" className="hover:text-[#00D1B2] transition-colors">
                        contato@apexconecta.com.br
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Siga-nos */}
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#00D1B2] block">
                SIGA-NOS
              </span>
              <div className="flex gap-3">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:text-white hover:bg-[#0a2540] hover:border-[#0a2540] transition-all shadow-sm">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:text-white hover:bg-[#0a2540] hover:border-[#0a2540] transition-all shadow-sm">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:text-white hover:bg-[#0a2540] hover:border-[#0a2540] transition-all shadow-sm">
                  <svg className="w-4 h-4 stroke-current fill-none stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </a>
              </div>
            </div>

            {/* Imagem Corporativa de Skyscraper */}
            <div className="rounded-[24px] overflow-hidden shadow-lg aspect-[4/3] w-full border border-gray-100">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
                alt="Edifício Corporativo Apex Conecta Faria Lima"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </div>

          </div>

          {/* Lado Direito - Card do Formulário de Contato */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-gray-100 relative overflow-hidden min-h-[500px] flex flex-col justify-center">
              
              {!enviado ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#0a2540] tracking-tight">
                      Envie uma mensagem
                    </h2>
                    <p className="text-xs text-gray-400 mt-1">
                      Nossos consultores exclusivos retornarão seu contato em instantes.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Nome Completo */}
                    <div className="space-y-1.5">
                      <label htmlFor="nome" className="text-xs font-bold text-gray-500 uppercase">Nome Completo</label>
                      <input
                        type="text"
                        id="nome"
                        name="nome"
                        value={form.nome}
                        onChange={handleChange}
                        placeholder="Seu nome"
                        className={`w-full px-4 py-3 bg-slate-50 border rounded-lg text-sm font-semibold outline-none focus:bg-white focus:ring-2 focus:ring-[#00D1B2]/20 transition-all ${
                          erros.nome ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-[#00D1B2]'
                        }`}
                      />
                      {erros.nome && <p className="text-xs text-red-500 font-semibold">{erros.nome}</p>}
                    </div>

                    {/* E-mail Corporativo */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-bold text-gray-500 uppercase">E-mail Corporativo</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="seu@email.com"
                        className={`w-full px-4 py-3 bg-slate-50 border rounded-lg text-sm font-semibold outline-none focus:bg-white focus:ring-2 focus:ring-[#00D1B2]/20 transition-all ${
                          erros.email ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-[#00D1B2]'
                        }`}
                      />
                      {erros.email && <p className="text-xs text-red-500 font-semibold">{erros.email}</p>}
                    </div>
                  </div>

                  {/* Telefone / WhatsApp */}
                  <div className="space-y-1.5">
                    <label htmlFor="telefone" className="text-xs font-bold text-gray-500 uppercase">Telefone / WhatsApp</label>
                    <input
                      type="text"
                      id="telefone"
                      name="telefone"
                      value={form.telefone}
                      onChange={handleChange}
                      placeholder="(11) 99999-9999"
                      className={`w-full px-4 py-3 bg-slate-50 border rounded-lg text-sm font-semibold outline-none focus:bg-white focus:ring-2 focus:ring-[#00D1B2]/20 transition-all ${
                        erros.telefone ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-[#00D1B2]'
                      }`}
                    />
                    {erros.telefone && <p className="text-xs text-red-500 font-semibold">{erros.telefone}</p>}
                  </div>

                  {/* Mensagem */}
                  <div className="space-y-1.5">
                    <label htmlFor="mensagem" className="text-xs font-bold text-gray-500 uppercase">Mensagem</label>
                    <textarea
                      id="mensagem"
                      name="mensagem"
                      value={form.mensagem}
                      onChange={handleChange}
                      rows="4"
                      placeholder="Como podemos ajudar você hoje?"
                      className={`w-full px-4 py-3 bg-slate-50 border rounded-lg text-sm font-semibold outline-none focus:bg-white focus:ring-2 focus:ring-[#00D1B2]/20 transition-all resize-none ${
                        erros.mensagem ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-[#00D1B2]'
                      }`}
                    />
                    {erros.mensagem && <p className="text-xs text-red-500 font-semibold">{erros.mensagem}</p>}
                  </div>

                  {/* Botão de Envio */}
                  <button
                    type="submit"
                    disabled={carregando}
                    className="w-full py-4 bg-[#006B5A] hover:bg-[#005143] disabled:bg-gray-300 text-white font-extrabold text-xs uppercase tracking-widest rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {carregando ? (
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Solicitar Atendimento de Consultoria</span>
                        <Send size={14} />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* ESTADO DE SUCESSO PREMIUM COM MENSAGEM CUSTOMIZADA */
                <div className="text-center space-y-6 max-w-md mx-auto py-8">
                  <div className="w-16 h-16 bg-[#00D1B2]/10 text-[#00D1B2] rounded-full flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle size={36} className="animate-bounce" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-2xl font-black text-[#0a2540] tracking-tight">Solicitação Enviada!</h2>
                    <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Apex Privé Desk</p>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed font-semibold">
                    Recebemos sua solicitação com sucesso! Um consultor especializado da nossa equipe <strong className="text-[#0a2540]">Privé Desk</strong> entrará em contato em até <span className="text-[#006B5A] font-extrabold">15 minutos via WhatsApp</span> para dar início ao seu atendimento exclusivo.
                  </p>
                  <div className="pt-2">
                    <button
                      onClick={() => {
                        setForm({ nome: '', email: '', telefone: '', mensagem: '' });
                        setEnviado(false);
                      }}
                      className="px-6 py-2.5 border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-bold rounded-lg transition-all cursor-pointer"
                    >
                      Enviar Nova Mensagem
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

        {/* 3. SEÇÃO DE LOCALIZAÇÃO PREMIUM (MAPA SIMULADO DO STITCH COM CARD FLUTUANTE) */}
        <section className="space-y-6 pt-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#00D1B2] block">
            ONDE ESTAMOS
          </span>
          
          <div className="relative rounded-[28px] overflow-hidden bg-slate-200 border border-slate-300/50 shadow-inner h-[400px] flex items-center justify-center">
            
            {/* Mapa Minimalista Estilizado em Vetor */}
            <div className="absolute inset-0 z-0 opacity-40 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:16px_16px] bg-slate-100" />
            
            {/* Grade de ruas simulada por SVG */}
            <svg className="absolute inset-0 w-full h-full text-slate-300/60 z-0 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              <line x1="10%" y1="0" x2="10%" y2="100%" stroke="currentColor" strokeWidth="2" />
              <line x1="40%" y1="0" x2="40%" y2="100%" stroke="currentColor" strokeWidth="4" />
              <line x1="75%" y1="0" x2="75%" y2="100%" stroke="currentColor" strokeWidth="2" />
              <line x1="0" y1="30%" x2="100%" y2="30%" stroke="currentColor" strokeWidth="4" />
              <line x1="0" y1="70%" x2="100%" y2="70%" stroke="currentColor" strokeWidth="2" />
              <circle cx="40%" cy="30%" r="48" fill="rgba(0, 209, 178, 0.05)" />
            </svg>

            {/* Pin de Localização Premium */}
            <div className="relative z-10 flex flex-col items-center gap-1 cursor-default transform hover:scale-105 transition-transform">
              <div className="px-4 py-2 bg-white rounded-full shadow-lg border border-gray-100 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00D1B2] animate-ping shrink-0" />
                <span className="text-xs font-black text-[#0a2540]">Faria Lima Localização Premium</span>
              </div>
              <div className="w-0.5 h-6 bg-[#00D1B2] shadow-sm" />
              <div className="w-2 h-2 rounded-full bg-[#0a2540] shadow" />
            </div>

            {/* Card Flutuante de Endereço e Acesso Rápido */}
            <div className="absolute bottom-6 right-6 z-20 bg-white rounded-2xl p-6 shadow-xl border border-gray-100 max-w-xs space-y-4">
              <div className="space-y-1">
                <h4 className="font-extrabold text-sm text-[#0a2540]">Apex Conecta Faria Lima</h4>
                <p className="text-[11px] text-gray-500 font-semibold leading-relaxed">
                  Av. Brigadeiro Faria Lima, 3477<br />
                  Itaim Bibi, São Paulo - SP
                </p>
              </div>
              <div className="text-[11px] text-gray-500 space-y-1 border-t border-gray-100 pt-3">
                <p><strong>WhatsApp:</strong> +55 11 93305-1786</p>
                <p><strong>E-mail:</strong> contato@apexconecta.com.br</p>
              </div>
              <a
                href="https://maps.google.com/?q=Av.+Brigadeiro+Faria+Lima,+3477+-+Itaim+Bibi,+São+Paulo+-+SP"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-gray-700 text-[10px] font-bold uppercase tracking-wider rounded-md text-center block transition-colors"
              >
                Como Chegar
              </a>
            </div>

          </div>
        </section>

      </main>

      {/* 4. FOOTER (STITCH COMPATÍVEL COM PÁGINAS EXISTENTES) */}
      <footer className="bg-[#0A2540] text-white border-t border-white/10 pt-16 pb-12">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            
            {/* Coluna 1 - Sobre */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-[#00D1B2] text-white flex items-center justify-center font-bold text-lg">
                  A
                </div>
                <span className="text-lg font-bold">APEX CONECTA</span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed font-semibold">
                Plataforma imobiliária de alto padrão especializada nas regiões mais nobres de São Paulo, Barueri e Alphaville.
              </p>
            </div>

            {/* Coluna 2 - Acesso Rápido */}
            <div>
              <h4 className="text-xs uppercase tracking-widest font-extrabold text-[#00D1B2] mb-4">
                Acesso Rápido
              </h4>
              <ul className="space-y-2 text-xs text-gray-400 font-semibold">
                <li><Link to="/" className="hover:text-white transition-colors">Início</Link></li>
                <li><Link to="/imoveis" className="hover:text-white transition-colors">Imóveis em Destaque</Link></li>
                <li><Link to="/sobre" className="hover:text-white transition-colors">Sobre Nós</Link></li>
              </ul>
            </div>

            {/* Coluna 3 - Institucional */}
            <div>
              <h4 className="text-xs uppercase tracking-widest font-extrabold text-[#00D1B2] mb-4">
                Institucional
              </h4>
              <ul className="space-y-2 text-xs text-gray-400 font-semibold">
                <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Política de Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Mapa do Site</a></li>
              </ul>
            </div>

            {/* Coluna 4 - Newsletter */}
            <div className="space-y-4">
              <h4 className="text-xs uppercase tracking-widest font-extrabold text-[#00D1B2] mb-4">
                Newsletter
              </h4>
              <p className="text-xs text-gray-400 font-semibold">
                Receba oportunidades exclusivas por e-mail.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Seu melhor e-mail"
                  className="px-3 py-2 bg-slate-900 border border-white/10 rounded text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#00D1B2] w-full"
                />
                <button className="px-4 py-2 bg-[#00D1B2] hover:bg-[#00bda1] text-white text-xs font-bold rounded transition-colors cursor-pointer">
                  OK
                </button>
              </div>
            </div>
          </div>

          {/* Direitos Autorais */}
          <div className="pt-8 text-center md:flex md:justify-between text-xs text-gray-500">
            <p>© 2026 Apex Conecta Imóveis. Todos os direitos reservados.</p>
            <p className="mt-2 md:mt-0">Desenvolvido com ReactJS & Vite</p>
          </div>
        </div>
      </footer>

    </div>
  );
};
