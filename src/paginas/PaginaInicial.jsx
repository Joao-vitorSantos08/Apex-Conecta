import React from 'react';
import { Cabecalho, Rodape } from '../componentes/layout/Navegacao';
import { FiltroDeBusca } from '../componentes/imoveis/FiltroDeBusca';
import { GridImoveis } from '../componentes/imoveis/GridImoveis';
import { imoveisDestaque, estatisticasPlataforma } from '../servicos/dadosImoveis';
import { Botao } from '../componentes/comuns/Botao';
import { ShieldCheck, Award, Key, ArrowRight } from 'lucide-react';

/**
 * Página Principal (Home) fiel ao projeto Apex Conecta Imóveis Platform do Google Stitch.
 */
export const PaginaInicial = () => {
  const handleBuscar = (filtros) => {
    console.log("Filtro aplicado:", filtros);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-background)]">
      <Cabecalho />

      {/* Hero Section Imersiva com Filtro de Busca */}
      <section className="relative pt-16 pb-24 md:pt-24 md:pb-32 bg-[var(--color-primary)] text-white overflow-hidden">
        {/* Background Pattern suave */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#00d1b2_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="max-w-[var(--container-max)] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-white/10 text-[var(--color-secondary)] mb-4 border border-white/10">
              Barueri • Alphaville • São Paulo
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Sua Conexão com os Imóveis mais Exclusivos do Brasil.
            </h1>
            <p className="mt-4 text-base md:text-lg text-gray-300 font-normal leading-relaxed">
              Curadoria minuciosa de residências de alto padrão, penthouses e mansões para clientes exigentes que buscam confidencialidade e precisão.
            </p>
          </div>

          {/* Filtro Flutuante */}
          <FiltroDeBusca onBuscar={handleBuscar} />
        </div>
      </section>

      {/* Seção de Estatísticas (Quiet Luxury) */}
      <section className="bg-white border-y border-gray-100 py-10">
        <div className="max-w-[var(--container-max)] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {estatisticasPlataforma.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <span className="text-3xl md:text-4xl font-extrabold text-[var(--color-primary)]">
                  {item.valor}
                </span>
                <p className="text-xs text-[var(--color-on-surface-variant)] uppercase tracking-wider font-medium">
                  {item.rotulo}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vitrine de Imóveis em Destaque */}
      <div id="destaques">
        <GridImoveis
          imoveis={imoveisDestaque}
          subtitulo="Portfólio Selecionado"
          titulo="Propriedades em Destaque"
        />
      </div>

      {/* Seção Sobre / Diferenciais da Apex */}
      <section id="sobre" className="py-20 bg-white">
        <div className="max-w-[var(--container-max)] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Imagem Arquitetônica */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80"
                  alt="Arquitetura de luxo Apex"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 hidden sm:block bg-[var(--color-primary)] text-white p-6 rounded-xl shadow-xl max-w-xs">
                <span className="text-2xl font-bold text-[var(--color-secondary)]">100%</span>
                <p className="text-xs text-gray-300 mt-1">Transações com acompanhamento jurídico completo.</p>
              </div>
            </div>

            {/* Conteúdo Institucional */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-widest text-[var(--color-tertiary)] font-bold">
                Por que a Apex Conecta?
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-primary)] tracking-tight leading-snug">
                Excelência Operacional e Inteligência de Mercado no Segmento Imobiliário.
              </h2>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                Nossa atuação vai além da intermediação tradicional. Combinamos inteligência de dados locais em São Paulo e Barueri com uma rede privada de investidores e famílias de altíssimo patrimônio.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-lg bg-[var(--color-surface-container)] flex items-center justify-center shrink-0 text-[var(--color-tertiary)]">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-[var(--color-primary)]">Sigilo & Off-Market</h4>
                    <p className="text-xs text-gray-500 mt-0.5">Acesso exclusivo a propriedades que não estão publicadas nos portais convencionais.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-lg bg-[var(--color-surface-container)] flex items-center justify-center shrink-0 text-[var(--color-tertiary)]">
                    <Award size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-[var(--color-primary)]">Avaliação de Ativos</h4>
                    <p className="text-xs text-gray-500 mt-0.5">Laudos precisos considerando métricas de valorização e potencial arquitetônico.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-lg bg-[var(--color-surface-container)] flex items-center justify-center shrink-0 text-[var(--color-tertiary)]">
                    <Key size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-[var(--color-primary)]">Assessoria Concierge</h4>
                    <p className="text-xs text-gray-500 mt-0.5">Acompanhamento completo do primeiro atendimento até a entrega das chaves.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Banner de Chamada para Ação (CTA) */}
      <section id="contato" className="py-16 bg-[var(--color-primary)] text-white">
        <div className="max-w-[var(--container-max)] mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Deseja anunciar ou adquirir um imóvel de alto padrão?
          </h2>
          <p className="text-gray-300 text-sm md:text-base leading-relaxed">
            Nossos consultores sêniores estão prontos para oferecer um atendimento personalizado e discreto.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
            <Botao
              texto="Falar com um Consultor Privé"
              variante="primario"
              tamanho="lg"
              iconeDireita={<ArrowRight size={18} />}
            />
          </div>
        </div>
      </section>

      <Rodape />
    </div>
  );
};
