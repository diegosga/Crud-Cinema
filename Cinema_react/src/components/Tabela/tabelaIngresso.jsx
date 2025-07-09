import { useState, useEffect, use} from "react";
  
    
export function TabelaIngresso(){
    const fetchIngresso = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/ingresso`); // Assumindo que você tem um endpoint /ingresso
        if (!response.ok) {
          throw new Error("Erro ao buscar ingressos");
        }
        const data = await response.json();
        setIngresso(data); // Atualiza o estado 'ingresso' com os dados receb
        const tableBody = document.getElementById('tabelaIngresso').getElementsByTagName('tbody')[0];
      } catch (error) {
        console.error("Erro ao carregar ingressos:", error.message);
        alert(`Erro ao carregar ingressos: ${error.message}`);
      }
}
useEffect(() => {
  fetchIngresso();
}, []);
    const [ingresso, setIngresso] = useState([]);
    const API_BASE_URL = "http://localhost:3000";
    
    const ExcluirIngresso = (id) => {
      fetch(`${API_BASE_URL}/ingresso/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          
        },
      })
      console.log("Tentando excluir ingresso com ID:", id);
    }
    const EditarIngresso= (id) => {
      fetch(`${API_BASE_URL}/ingresso/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
      })}

    return (
    <div className="row">
    <div className="col-12">

    <table className="table table-striped" id="tabelaIngresso">
      <thead>
        <tr>
        <td>Cliente</td>
        <td>CPF</td>
        <td>Sessao</td>
        <td>Assento</td>
        <td>Pagamento</td>
        </tr>
      </thead>

      <tbody id = "tabelaIngresso">
        
        {ingresso.map((ingresso) => (
          <tr key = {ingresso.id}>
            <td>{ingresso.cliente}</td>
            <td>{ingresso.cpf}</td>
            <td>{ingresso.sessaoId}</td>
            <td>{ingresso.assento}</td>
            <td>{ingresso.pagamento}</td>
            <button onClick={() => ExcluirIngresso(ingresso.id)} className="btn btn-danger">Excluir</button>
            <button onClick={() => EditarIngresso(ingresso.id)} className="btn btn-warning">Editar</button>
          </tr>
        ))}
      </tbody>
    </table>

    </div>
    </div>
  );
}