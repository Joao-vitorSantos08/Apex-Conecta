import React from 'react';
import { Building, Phone, Mail, MapPin, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * Componente Cabecalho (Navbar) alinhado ao Apex Conecta Imóveis.
 */
export const Cabecalho = () => {
  return (
    <header className="sticky top-0 z-50 bg-[var(--color-primary)] text-white shadow-md border-b border-white/10">
      <div className="max-w-[var(--container-max)] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Marca Apex Conecta */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-lg bg-[var(--color-secondary)] text-white flex items-center justify-center font-bold text-xl group-hover:scale-105 transition-transform">
            A
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-white leading-none">
              APEX <span className="text-[var(--color-secondary)]">CONECTA</span>
            </span>
            <span className="text-[10px] uppercase tracking-widest text-[var(--color-on-primary-container)] font-medium mt-1">
              Imóveis de Alto Padrão
            </span>
          </div>
        </Link>

        {/* Links de Navegação */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link to="/" className="text-white hover:text-[var(--color-secondary)] transition-colors">
            Início
          </Link>
          <a href="#destaques" className="text-gray-300 hover:text-white transition-colors">
            Imóveis em Destaque
          </a>
          <a href="#sobre" className="text-gray-300 hover:text-white transition-colors">
            Sobre a Apex
          </a>
          <a href="#contato" className="text-gray-300 hover:text-white transition-colors">
            Fale com um Especialista
          </a>
        </nav>

        {/* Contato Rápido no Header */}
        <div className="hidden lg:flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2 text-gray-300">
            <Phone size={14} className="text-[var(--color-secondary)]" />
            <span>(11) 99876-5432</span>
          </div>
          <a
            href="#contato"
            className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-md text-white font-semibold transition-colors flex items-center gap-1"
          >
            <span>Atendimento Privé</span>
            <ChevronRight size={14} />
          </a>
        </div>
      </div>
    </header>
  );
};

/**
 * Componente Rodape (Footer) alinhado ao Apex Conecta Imóveis.
 */
export const Rodape = () => {
  return (
    <footer className="bg-[var(--color-primary)] text-white border-t border-white/10 pt-16 pb-12">
      <div className="max-w-[var(--container-max)] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Coluna 1 - Sobre */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-[var(--color-secondary)] text-white flex items-center justify-center font-bold text-lg">
                A
              </div>
              <span className="text-lg font-bold">APEX CONECTA</span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Plataforma imobiliária de alto padrão especializada nas regiões mais nobres de São Paulo, Barueri e Alphaville.
            </p>
          </div>

          {/* Coluna 2 - Navegação */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-secondary)] mb-4">
              Navegação
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Casas de Luxo em Alphaville</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Coberturas nos Jardins</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Apartamentos no Itaim Bibi</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Lançamentos Exclusivos</a></li>
            </ul>
          </div>

          {/* Coluna 3 - Regiões */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-secondary)] mb-4">
              Regiões Atendidas
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-300">
              <li>São Paulo - Jardins & Itaim</li>
              <li>Barueri - Alphaville</li>
              <li>Santana de Parnaíba - Tamboré</li>
              <li>Morumbi & Vila Nova Conceição</li>
            </ul>
          </div>

          {/* Coluna 4 - Contato */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-secondary)] mb-4">
              Privé Desk
            </h4>
            <div className="space-y-3 text-xs text-gray-300">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-[var(--color-secondary)] shrink-0" />
                <span>Av. Alphaville, 1000 - Barueri/SP</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} className="text-[var(--color-secondary)] shrink-0" />
                <span>+55 (11) 99876-5432</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-[var(--color-secondary)] shrink-0" />
                <span>atendimento@apexconecta.com.br</span>
              </div>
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
  );
};
