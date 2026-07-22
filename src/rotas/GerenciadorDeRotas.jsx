import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PaginaInicial } from '../paginas/PaginaInicial';

/**
 * Mapeamento centralizado de rotas da aplicação (React Router DOM).
 */
export const GerenciadorDeRotas = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PaginaInicial />} />
        {/* Outras rotas serão adicionadas sob solicitação explícita do usuário */}
      </Routes>
    </BrowserRouter>
  );
};
