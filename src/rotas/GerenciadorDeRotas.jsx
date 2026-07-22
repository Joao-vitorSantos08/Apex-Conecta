import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PaginaInicial } from '../paginas/PaginaInicial';
import { CatalogoImoveis } from '../paginas/CatalogoImoveis';

/**
 * Mapeamento centralizado de rotas da aplicação (React Router DOM).
 */
export const GerenciadorDeRotas = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PaginaInicial />} />
        <Route path="/imoveis" element={<CatalogoImoveis />} />
        {/* Outras rotas serão adicionadas sob solicitação explícita do usuário */}
      </Routes>
    </BrowserRouter>
  );
};
