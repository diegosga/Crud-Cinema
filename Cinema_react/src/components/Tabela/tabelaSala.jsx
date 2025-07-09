import React, { useEffect, useState } from "react";
export function TabelaSala(){
        const fetchSala = async () => {
          try {
            const response = await fetch(`${API_BASE_URL}/sala`); // Assumindo que você tem um endpoint /sala
            if (!response.ok) {
              throw new Error("Erro ao buscar salas");
            }
            const data = await response.json();
            setSala(data); // Atualiza o estado 'sala' com os dados recebidos
          } catch (error) {
            console.error("Erro ao carregar salas:", error.message);
            alert(`Erro ao carregar salas: ${error.message}`);
          }
        };
        
        useEffect(() => {
          fetchSala();
        }, []);
        
        const [sala, setSala] = useState([]);
        const API_BASE_URL = "http://localhost:3000";
        
        const ExcluirSala = (id) => {
          fetch(`${API_BASE_URL}/sala/${id}`, {
            method: "DELETE",
            headers: {
              "Content-Type": "application/json",
              
            },
          })
          console.log("Tentando excluir sala com ID:", id);
        }
        
        const EditarSala= (id) => {
          fetch(`${API_BASE_URL}/sala/${id}`, {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ numero, capacidade, tipo }),

          })}
        return (
        <div className="row">
        <div className="col-12">
        <table className="table table-striped">
            <thead>
                <tr>
                <td>Numero</td>
                <td>Tipo</td>
                <td>Capacidade</td>
                </tr>
            </thead>
        
            <tbody id="tabelaSala">
                {sala.map((sala) => (
                <tr key={sala.id}>
                    <td>{sala.numero}</td>
                    <td>{sala.tipo}</td>
                    <td>{sala.capacidade}</td>
                    <td>
                    <button className="btn btn-danger" onClick={() => ExcluirSala(sala.id)}>Excluir</button>
                    <button className="btn btn-primary" onClick={() => EditarSala(sala.id)}>Editar</button>
                    </td>
                </tr>
                ))}
            </tbody>
        </table>
        </div>
        </div>
        );
        }