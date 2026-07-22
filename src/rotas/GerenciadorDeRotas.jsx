import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PaginaInicial } from '../paginas/PaginaInicial';
import { CatalogoImoveis } from '../paginas/CatalogoImoveis';
import { DetalhesImovel } from '../paginas/DetalhesImovel';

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
        {/* Outras rotas serão adicionadas sob solicitação explícita do usuário */}
      </Routes>
    </BrowserRouter>
  );
};
