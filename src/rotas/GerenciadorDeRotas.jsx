import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PaginaInicial } from '../paginas/PaginaInicial';
import { CatalogoImoveis } from '../paginas/CatalogoImoveis';
import { DetalhesImovel } from '../paginas/DetalhesImovel';
import { AgendamentoVisita } from '../paginas/AgendamentoVisita';
import { AnunciarImovel } from '../paginas/AnunciarImovel';

/**
 * Mapeamento centralizado de rotas da aplicação (React Router DOM).
 */
export const GerenciadorDeRotas = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PaginaInicial />} />
        <Route path="/imoveis" element={<CatalogoImoveis />} />
        <Route path="/imovel/:id" element={<DetalhesImovel />} />
        <Route path="/agendamento" element={<AgendamentoVisita />} />
        <Route path="/anunciar" element={<AnunciarImovel />} />
        {/* Outras rotas serão adicionadas sob solicitação explícita do usuário */}
      </Routes>
    </BrowserRouter>
  );
};
