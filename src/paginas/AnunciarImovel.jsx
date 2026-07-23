import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronDown, Sparkles, Flame, ShieldCheck } from 'lucide-react';

export const AnunciarImovel = () => {
  // Dados do formulário
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [celular, setCelular] = useState('');
  const [tipoImovel, setTipoImovel] = useState('Apartamento');
  const [finalidade, setFinalidade] = useState('Venda');
  const [endereco, setEndereco] = useState('');
  const [area, setArea] = useState('');
  const [dormitorios, setDormitorios] = useState('');
  const [banheiros, setBanheiros] = useState('');
  const [vagas, setVagas] = useState('');

  // Controle de Accordion FAQ
  const [faqAberto, setFaqAberto] = useState({
    0: false,
    1: false,
    2: false
  });

  // Modal de confirmação
  const [confirmado, setConfirmado] = useState(false);

  const toggleFaq = (index) => {
    setFaqAberto((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nome || !email || !celular || !endereco) {
      alert("Por favor, preencha as informações obrigatórias.");
      return;
    }
    setConfirmado(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 antialiased flex flex-col justify-between selection:bg-[#00D1B2] selection:text-white">
      
      {/* 1. HEADER (FIEL AO STITCH) */}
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
            <Link to="/sobre" className="hover:text-[#0A2540] transition-colors">Sobre nós</Link>
          </nav>

          <Link to="/anunciar" className="px-6 py-2.5 bg-[#0A2540] hover:bg-[#06182b] text-white text-xs font-bold rounded-full transition-all duration-200 shadow-md">
            Anunciar Imóvel
          </Link>
        </div>
      </header>

      {/* 2. HERO SECTION COM IMAGEM DE APARTAMENTO DE LUXO E CHAMADA DE ANÚNCIO */}
      <section className="relative min-h-[50vh] flex flex-col items-center justify-center text-left text-white px-6 overflow-hidden">
        {/* Background Imersivo com Overlay Escuro Gradiente */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=90"
            alt="Anunciar Imóvel na Apex"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/55" />
        </div>

        {/* Conteúdo Centralizado */}
        <div className="relative z-10 max-w-[1280px] mx-auto w-full space-y-6 py-12">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight max-w-2xl">
            Anuncie seu Imóvel com a Apex Conecta
          </h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-xl font-medium leading-relaxed">
            Conectamos seu patrimônio aos compradores mais qualificados de São Paulo e Barueri com tecnologia de ponta e assessoria especializada.
          </p>
          <div className="pt-2">
            <a href="#cadastro" className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#006B5A] hover:bg-[#005143] text-white font-bold text-xs rounded-lg shadow-lg transition-all cursor-pointer">
              <span>Começar agora</span>
              <span>⬇️</span>
            </a>
          </div>
        </div>
      </section>

      {/* 3. SEÇÃO FORMULÁRIO DE CADASTRO */}
      <section id="cadastro" className="py-16 max-w-[1280px] mx-auto px-6 w-full space-y-8">
        
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a2540] tracking-tight">
            Cadastre seu Imóvel
          </h2>
          <p className="text-xs text-gray-500 font-semibold max-w-md mx-auto">
            Preencha os dados básicos abaixo para iniciar a avaliação do seu patrimônio.
          </p>
        </div>

        {/* Bloco Formulário Centralizado (Fiel ao Stitch) */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl p-6 sm:p-10 shadow-sm border border-gray-150">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Primeira Linha: Dados do Proprietário */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                  Nome Completo
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Roberto da Silva"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#0A2540]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                  E-mail
                </label>
                <input
                  type="email"
                  required
                  placeholder="roberto@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#0A2540]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                  Telefone / WhatsApp
                </label>
                <input
                  type="tel"
                  required
                  placeholder="(11) 99999-9999"
                  value={celular}
                  onChange={(e) => setCelular(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#0A2540]"
                />
              </div>
            </div>

            {/* Segunda Linha: Tipo e Finalidade */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                  Tipo do Imóvel
                </label>
                <select
                  value={tipoImovel}
                  onChange={(e) => setTipoImovel(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#0A2540] cursor-pointer"
                >
                  <option value="Apartamento">Apartamento</option>
                  <option value="Casa Condomínio">Casa em Condomínio</option>
                  <option value="Cobertura">Cobertura</option>
                  <option value="Mansão">Mansão / Villa</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                  Finalidade
                </label>
                <div className="flex gap-4 items-center h-10">
                  <label className="flex items-center gap-2 text-xs font-bold text-slate-750 cursor-pointer">
                    <input
                      type="radio"
                      name="finalidade"
                      checked={finalidade === 'Venda'}
                      onChange={() => setFinalidade('Venda')}
                      className="w-4 h-4 accent-[#006B5A]"
                    />
                    <span>Quero Vender</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs font-bold text-slate-750 cursor-pointer">
                    <input
                      type="radio"
                      name="finalidade"
                      checked={finalidade === 'Locação'}
                      onChange={() => setFinalidade('Locação')}
                      className="w-4 h-4 accent-[#006B5A]"
                    />
                    <span>Quero Alugar</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Terceira Linha: Endereço */}
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                Endereço / Cidade / Bairro
              </label>
              <input
                type="text"
                required
                placeholder="Região do seu imóvel ou endereço completo"
                value={endereco}
                onChange={(e) => setEndereco(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#0A2540]"
              />
            </div>

            {/* Quarta Linha: Medidas (Area, Dormitórios, Banheiros, Vagas) */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                  Área útil (m²)
                </label>
                <input
                  type="number"
                  placeholder="0"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#0A2540]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                  Dormitórios
                </label>
                <input
                  type="number"
                  placeholder="0"
                  value={dormitorios}
                  onChange={(e) => setDormitorios(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#0A2540]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                  Banheiros
                </label>
                <input
                  type="number"
                  placeholder="0"
                  value={banheiros}
                  onChange={(e) => setBanheiros(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#0A2540]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                  Vagas
                </label>
                <input
                  type="number"
                  placeholder="0"
                  value={vagas}
                  onChange={(e) => setVagas(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#0A2540]"
                />
              </div>
            </div>

            {/* Botão de Envio */}
            <div className="pt-4 text-center">
              <button
                type="submit"
                className="px-10 py-3.5 bg-[#0A2540] hover:bg-[#06182b] text-white text-xs font-extrabold uppercase tracking-widest rounded-lg transition-colors cursor-pointer shadow-md"
              >
                Cadastrar Imóvel
              </button>
            </div>

          </form>
        </div>

      </section>

      {/* 4. SEÇÃO DIFERENCIAIS (VISIBILIDADE, TECNOLOGIA, SEGURANÇA JURÍDICA) */}
      <section className="bg-slate-100/50 border-y border-gray-200/50 py-16">
        <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Visibilidade */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#E6FBF7] text-[#006B5A] flex items-center justify-center text-lg shrink-0">
              📣
            </div>
            <h4 className="font-bold text-[#0a2540] text-base">Máxima Visibilidade</h4>
            <p className="text-xs text-gray-500 font-semibold leading-relaxed">
              Seu imóvel em destaque nos principais portais imobiliários e redes sociais da região.
            </p>
          </div>

          {/* Card 2: Tecnologia */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#E6FBF7] text-[#006B5A] flex items-center justify-center text-lg shrink-0">
              📸
            </div>
            <h4 className="font-bold text-[#0a2540] text-base">Fotos & Tour 360°</h4>
            <p className="text-xs text-gray-500 font-semibold leading-relaxed">
              Alta qualidade visual para valorizar cada detalhe do seu patrimônio.
            </p>
          </div>

          {/* Card 3: Segurança */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#E6FBF7] text-[#006B5A] flex items-center justify-center text-lg shrink-0">
              🛡️
            </div>
            <h4 className="font-bold text-[#0a2540] text-base">Segurança Jurídica</h4>
            <p className="text-xs text-gray-500 font-semibold leading-relaxed">
              Assessoria jurídica completa do início ao fim para resguardar a transação.
            </p>
          </div>

        </div>
      </section>

      {/* 5. SEÇÃO FAQ DÚVIDAS FREQUENTES */}
      <section className="py-20 max-w-[800px] mx-auto px-6 w-full space-y-8">
        <h3 className="text-2xl font-extrabold text-[#0a2540] text-center tracking-tight">
          Dúvidas Frequentes
        </h3>

        <div className="space-y-4">
          {/* FAQ 1 */}
          <div className="border border-gray-200 rounded-xl bg-white overflow-hidden shadow-sm">
            <button
              onClick={() => toggleFaq(0)}
              className="w-full p-4 flex items-center justify-between font-bold text-sm text-[#0a2540] text-left cursor-pointer"
            >
              <span>Qual o custo de anunciar na Apex Conecta?</span>
              <ChevronDown size={18} className={`text-slate-500 transition-transform ${faqAberto[0] ? 'rotate-180' : ''}`} />
            </button>
            {faqAberto[0] && (
              <div className="p-4 pt-0 text-xs text-gray-500 font-semibold border-t border-gray-100">
                Anunciar seu imóvel é totalmente gratuito. Cobramos a comissão padrão de intermediação imobiliária apenas no momento da conclusão do negócio.
              </div>
            )}
          </div>

          {/* FAQ 2 */}
          <div className="border border-gray-200 rounded-xl bg-white overflow-hidden shadow-sm">
            <button
              onClick={() => toggleFaq(1)}
              className="w-full p-4 flex items-center justify-between font-bold text-sm text-[#0a2540] text-left cursor-pointer"
            >
              <span>Como é feita a sessão de fotos?</span>
              <ChevronDown size={18} className={`text-slate-500 transition-transform ${faqAberto[1] ? 'rotate-180' : ''}`} />
            </button>
            {faqAberto[1] && (
              <div className="p-4 pt-0 text-xs text-gray-500 font-semibold border-t border-gray-100">
                Disponibilizamos fotógrafos e videomakers especialistas em arquitetura sem custo adicional para capturar as melhores perspectivas do seu imóvel.
              </div>
            )}
          </div>

          {/* FAQ 3 */}
          <div className="border border-gray-200 rounded-xl bg-white overflow-hidden shadow-sm">
            <button
              onClick={() => toggleFaq(2)}
              className="w-full p-4 flex items-center justify-between font-bold text-sm text-[#0a2540] text-left cursor-pointer"
            >
              <span>Quanto tempo demora para publicar?</span>
              <ChevronDown size={18} className={`text-slate-500 transition-transform ${faqAberto[2] ? 'rotate-180' : ''}`} />
            </button>
            {faqAberto[2] && (
              <div className="p-4 pt-0 text-xs text-gray-500 font-semibold border-t border-gray-100">
                Após a sessão de fotos e aprovação do anúncio, seu imóvel é cadastrado e integrado às plataformas de busca em até 48 horas úteis.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* MODAL DE CONFIRMAÇÃO DE ANÚNCIO (MENSAGEM TOTALMENTE EXCLUSIVA E DETALHADA) */}
      {confirmado && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl text-center space-y-5 border border-gray-100">
            <div className="w-16 h-16 bg-[#E6FBF7] rounded-full flex items-center justify-center text-[#006B5A] mx-auto">
              <CheckCircle2 size={36} />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-[#0a2540]">
                Imóvel Cadastrado com Sucesso!
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-semibold">
                Olá <span className="text-[#0a2540] font-bold">{nome}</span>, recebemos as informações da sua propriedade para avaliação técnica. Um de nossos corretores seniores irá realizar a triagem e análise de mercado, entrando em contato em até <span className="text-[#006B5A] font-bold">24 horas úteis</span> para dar andamento ao anúncio.
              </p>
            </div>
            <div className="pt-2">
              <button
                onClick={() => setConfirmado(false)}
                className="px-6 py-2 bg-[#0A2540] hover:bg-[#06182b] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer shadow"
              >
                Voltar à Plataforma
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. RODAPÉ DEEP NAVY */}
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
