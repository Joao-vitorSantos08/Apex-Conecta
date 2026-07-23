import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageSquare, Shield, HelpCircle, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';

export const AgendamentoVisita = () => {
  // Estados para data e hora
  const [dataSelecionada, setDataSelecionada] = useState(6); // Padrão dia 6 (segunda-feira) como na imagem
  const [horarioSelecionado, setHorarioSelecionado] = useState('11:00'); // Padrão 11:00
  
  // Estados do formulário
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [celular, setCelular] = useState('');
  
  // Estado da mensagem de confirmação
  const [confirmado, setConfirmado] = useState(false);

  const diasDoCalendario = [
    { diaSemana: "DOM", numero: 29, mesPassado: true },
    { diaSemana: "SEG", numero: 30, mesPassado: true },
    { diaSemana: "TER", numero: 1, mesPassado: false },
    { diaSemana: "QUA", numero: 2, mesPassado: false },
    { diaSemana: "QUI", numero: 3, mesPassado: false },
    { diaSemana: "SEX", numero: 4, mesPassado: false },
    { diaSemana: "SÁB", numero: 5, mesPassado: false },
    { diaSemana: "DOM", numero: 6, mesPassado: false },
    { diaSemana: "SEG", numero: 7, mesPassado: false },
    { diaSemana: "TER", numero: 8, mesPassado: false },
    { diaSemana: "QUA", numero: 9, mesPassado: false },
    { diaSemana: "QUI", numero: 10, mesPassado: false },
    { diaSemana: "SEX", numero: 11, mesPassado: false },
    { diaSemana: "SÁB", numero: 12, mesPassado: false }
  ];

  const horariosDisponiveis = ["09:30", "11:00", "14:00", "16:30"];

  const handleConfirmar = (e) => {
    e.preventDefault();
    if (!nome || !email || !celular) {
      alert("Por favor, preencha todos os campos.");
      return;
    }
    setConfirmado(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 antialiased flex flex-col justify-between selection:bg-[#00D1B2] selection:text-white">
      
      {/* HEADER DE ACORDO COM O STITCH */}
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

      {/* ÁREA DO AGENDAMENTO */}
      <main className="max-w-[1280px] mx-auto px-6 py-10 flex-grow w-full space-y-8">
        
        {/* TÍTULO PRINCIPAL (FIEL À IMAGEM DO STITCH) */}
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0a2540] tracking-tight">
            Agende sua Visita de Forma Simples e Rápida
          </h1>
          <p className="text-sm text-gray-500 max-w-2xl font-medium">
            Escolha o melhor horário para conhecer seu futuro lar com o suporte especializado da Apex Conecta.
          </p>
        </div>

        {/* CONTAINER DO CALENDÁRIO E DADOS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LADO ESQUERDO: SELEÇÃO DE DATA E HORA */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100 space-y-8">
            
            {/* Seletor de Data */}
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="font-extrabold text-[#0a2540] text-lg">
                  Selecione uma Data
                </h3>
                <div className="flex gap-2">
                  <button className="w-8 h-8 rounded border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-slate-50 transition-colors cursor-pointer">
                    <ChevronLeft size={16} />
                  </button>
                  <button className="w-8 h-8 rounded border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-slate-50 transition-colors cursor-pointer">
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>

              {/* Calendário da Imagem (7 colunas) */}
              <div className="grid grid-cols-7 gap-y-4 gap-x-2 text-center">
                {/* Dias Semana */}
                {diasDoCalendario.slice(0, 7).map((dia, idx) => (
                  <span key={idx} className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">
                    {dia.diaSemana}
                  </span>
                ))}

                {/* Dias do Mês */}
                {diasDoCalendario.map((dia, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setDataSelecionada(dia.numero)}
                    className={`aspect-square w-10 h-10 mx-auto rounded-lg flex items-center justify-center text-xs font-bold transition-all cursor-pointer ${
                      dia.numero === dataSelecionada
                        ? 'bg-[#0A2540] text-white shadow-md'
                        : dia.mesPassado
                        ? 'text-gray-300'
                        : 'text-gray-700 hover:bg-slate-100'
                    }`}
                  >
                    {dia.numero}
                  </button>
                ))}
              </div>
            </div>

            {/* Seletor de Horários */}
            <div className="space-y-4">
              <h4 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider">
                HORÁRIOS DISPONÍVEIS
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {horariosDisponiveis.map((horario) => (
                  <button
                    key={horario}
                    type="button"
                    onClick={() => setHorarioSelecionado(horario)}
                    className={`py-3 text-xs font-bold rounded-lg border text-center transition-all cursor-pointer ${
                      horario === horarioSelecionado
                        ? 'bg-[#006B5A] text-white border-transparent shadow-sm'
                        : 'bg-white border-gray-200 text-gray-650 hover:bg-slate-50'
                    }`}
                  >
                    {horario}
                  </button>
                ))}
              </div>
            </div>

            {/* Aviso de Funcionamento */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-start gap-2.5 text-xs text-gray-500 font-semibold leading-relaxed">
              <span className="text-base shrink-0">ℹ️</span>
              <p>Aviso de funcionamento: Atendemos de segunda a sexta-feira, das 09:00 às 18:00, e aos sábados das 09:00 às 12:00.</p>
            </div>
          </div>

          {/* LADO DIREITO: FORMULÁRIO DE DADOS */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Bloco de Formulário */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100 space-y-6">
              <h3 className="font-extrabold text-[#0a2540] text-lg">
                Seus Dados
              </h3>

              <form onSubmit={handleConfirmar} className="space-y-4">
                {/* Nome */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Roberto da Silva"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#0A2540] transition-colors"
                  />
                </div>

                {/* E-mail */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                    E-mail
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="roberto@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#0A2540] transition-colors"
                  />
                </div>

                {/* WhatsApp */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                    Número de Celular / WhatsApp
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="(11) 99999-9999"
                    value={celular}
                    onChange={(e) => setCelular(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#0A2540] transition-colors"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#006B5A] hover:bg-[#005143] text-white font-bold text-sm rounded-lg transition-colors cursor-pointer shadow-md"
                  >
                    Confirmar Agendamento
                  </button>
                </div>
              </form>

              <div className="text-center">
                <span className="text-[10px] text-gray-400 font-semibold tracking-wider uppercase">
                  Ao confirmar, você concorda com nossas{" "}
                  <a href="#" className="underline hover:text-[#00D1B2] transition-colors">Políticas de Privacidade</a>.
                </span>
              </div>
            </div>

            {/* Bloco de Informação dos Especialistas */}
            <div className="bg-[#0A2540] text-white rounded-2xl p-5 shadow-md space-y-1">
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-[#00D1B2] block">
                ESPECIALISTAS
              </span>
              <span className="text-base font-bold block">
                Suporte Dedicado
              </span>
              <p className="text-xs text-gray-300 leading-relaxed font-semibold">
                Corretores prontos para te ajudar em cada etapa da negociação.
              </p>
            </div>

          </div>
        </div>

        {/* CONTATO E LOCALIZAÇÃO (ONDE ESTAMOS) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          
          {/* Caixa Onde Estamos */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4">
            <div className="space-y-1">
              <h4 className="font-bold text-[#0a2540] text-base">Onde estamos</h4>
              <p className="text-xs text-gray-500 font-semibold">Av. Paulista, 1500 - São Paulo, SP</p>
            </div>
            <div className="flex gap-3">
              <button className="flex-1 py-2.5 bg-[#0A2540] hover:bg-[#06182b] text-white text-xs font-bold rounded-lg flex items-center justify-center gap-2 cursor-pointer transition-colors">
                <span>📞</span>
                <span>Ligar</span>
              </button>
              <button className="flex-1 py-2.5 bg-[#006B5A] hover:bg-[#005143] text-white text-xs font-bold rounded-lg flex items-center justify-center gap-2 cursor-pointer transition-colors">
                <span>💬</span>
                <span>WhatsApp</span>
              </button>
            </div>
          </div>

          {/* Miniatura do Google Maps do Stitch */}
          <div className="relative rounded-2xl overflow-hidden shadow-sm aspect-[3/1] border border-gray-100 bg-slate-100 flex items-center justify-center">
            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80"
              alt="Localização Av Paulista"
              className="absolute inset-0 w-full h-full object-cover opacity-50"
            />
            <div className="absolute inset-0 bg-slate-900/10" />
            <button className="relative z-10 px-5 py-2 bg-white/95 text-slate-800 text-xs font-bold rounded-full shadow-md cursor-pointer transition-transform active:scale-95">
              Abrir no Google Maps
            </button>
          </div>

        </div>

      </main>

      {/* MODAL DE CONFIRMAÇÃO DE AGENDAMENTO (REQUISITO DA SOLICITAÇÃO) */}
      {confirmado && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl text-center space-y-5 border border-gray-100">
            <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center text-teal-650 mx-auto">
              <CheckCircle2 size={36} />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-[#0a2540]">
                Agendamento Confirmado!
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-semibold">
                Obrigado {nome}, sua visita foi agendada para o dia <span className="text-[#0a2540] font-bold">{dataSelecionada}</span> às <span className="text-[#0a2540] font-bold">{horarioSelecionado}</span>. Em breve, um corretor especialista entrará em contato para alinhar os detalhes da visita.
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

      {/* RODAPÉ DO AGENDAMENTO */}
      <footer className="bg-[#0A2540] text-white py-10 border-t border-white/5">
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
