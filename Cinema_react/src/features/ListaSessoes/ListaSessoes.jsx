import { useState, useEffect} from "react";
import {Input} from "../../components/Input/input";
import {Button} from "../../components/Botao/botao";
import { Link } from 'react-router';
import { VendaIngressos } from "../VendaIngresso/VendaIngressos";
export function ListaSessoes() {

  const fetchSessao = async () => {
    try {
      
      const response = await fetch(`${API_BASE_URL}/sessao`); 
      if (!response.ok) {
        throw new Error("Erro ao buscar sessões");
      }
      const data = await response.json();
      setSessao(data); 
    } catch (error) {
      console.error("Erro ao carregar sessoes:", error.message);
      alert(`Erro ao carregar sessoes: ${error.message}`);
    }
  }
  useEffect(() => {
    fetchSessao();
  }, []);
  const API_BASE_URL = "http://localhost:3000";
  const [sessao, setSessao] = useState([]);

  const ExcluirSessao = (id) => {
    fetch(`${API_BASE_URL}/sessao/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        
      },
    })
    console.log("Tentando excluir sessao com ID:", id);
  }
  const EditarSessao= (id) => {
    fetch(`${API_BASE_URL}/sessao/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
    })}

    return (
       <table className="table table-bordered table-striped">
        <thead className="table-dark">
        <tr>
          <th>#</th>
          <th>Filme</th>
          <th>Sala</th>
          <th>Data e hora</th>
          <th>Preço</th>
        </tr>
      </thead>
      <tbody>
        {sessao.length === 0 ? (
          <tr>
            <td colSpan="6" className="text-center">
              Nenhuma sessão cadastrada.
            </td>
          </tr>
        ) : (
          sessao.map((sessao, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{sessao.filmeNome}</td>
              <td>{sessao.salaNum}</td>
              <td>{new Date(sessao.dataHora).toLocaleString()}</td>
              <td>R$ {sessao.preco}</td>
              <td> <li className="nav-item"> <Link className='nav-link text-black fs-5 px-2' to="/VendaIngressos">Comprar</Link> </li>
              </td>
              <td>
              <button className="btn btn-warning btn-sm btn-editar" data-id="${sessao.id}" onClick={() => EditarSessao(sessao.id)}>
                <i className="bi bi-pencil-square"></i>
              </button>
              &nbsp;
              <button className="btn btn-danger btn-sm btn-excluir" data-id="${sessao.id}" onClick={() => ExcluirSessao(sessao.id)}>
                <i className="bi bi-trash-fill"></i>
              </button>
            </td>
            </tr>
          ))
        )}
      </tbody>

       </table>
    );
}