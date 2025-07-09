import { Link } from 'react-router';
export function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container-fluid">
      <a className="navbar-brand" href="/">Cinema</a>
      <ul className="nav me-auto">
        
        <li className="nav-item"> <Link className='nav-link text-black fs-5 px-2' to="/CadastroFilme">Cadastrar Filme</Link> </li>
        <li className="nav-item"> <Link className='nav-link text-black fs-5 px-2' to="/CadastroSala">Cadastrar Sala</Link> </li>
        <li className="nav-item"> <Link className='nav-link text-black fs-5 px-2' to="/CadastroSessao">Cadastrar Sessão</Link> </li>
        <li className="nav-item"> <Link className='nav-link text-black fs-5 px-2' to="/ListaSessoes">Listar Sessões</Link> </li>
        <li className="nav-item"> <Link className='nav-link text-black fs-5 px-2' to="/VendaIngressos">Venda de Ingressos</Link> </li>
      </ul>

       
        
      </div>
    </nav>
  );
}