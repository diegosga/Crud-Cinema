import { Routes, Route } from 'react-router-dom';

// Importações dos componentes principais
import { CadastroFilme } from '../features/CadastroFilme/CadastroFilme';
import { CadastroSala } from '../features/CadastroSala/CadastroSala';
import { CadastroSessao } from '../features/CadastroSessao/CadastroSessao';
import { VendaIngressos } from '../features/VendaIngresso/VendaIngressos';
import { ListaSessoes } from '../features/ListaSessoes/ListaSessoes';

export function AppRoutes() {
  return (
      <Routes>
        <Route path="/CadastroFilme" element={<CadastroFilme />} />
        <Route path="/CadastroSala" element={<CadastroSala />} />
        <Route path="/CadastroSessao" element={<CadastroSessao />} />
        <Route path="/VendaIngressos" element={<VendaIngressos />} />
        <Route path="/ListaSessoes" element={<ListaSessoes />} />
      </Routes>
  );
}
