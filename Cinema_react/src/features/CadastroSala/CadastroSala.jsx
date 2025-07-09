import { useState, useEffect } from "react";
import { Input } from "../../components/Input/input";
import { Button } from "../../components/Botao/botao";
import { Select } from "../../components/Select/select";

export function CadastroSala() {

    const [numero, setNumero] = useState("");
    const [capacidade, setCapacidade] = useState("");
    const [tipo, setTipo] = useState("");
    const [salas, setSalas] = useState([]);
    const [salaIdEmEdicao, setSalaIdEmEdicao] = useState(null);
    const [isEditing, setIsEditing] = useState(false);

    const API_BASE_URL = "http://localhost:3000";


    const fetchSalas = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/sala`);
            if (!response.ok) {
                throw new Error("Erro ao buscar salas.");
            }
            const data = await response.json();
            setSalas(data);
        } catch (error) {
            console.error("Erro ao carregar salas:", error.message);
            alert(`Erro ao carregar salas: ${error.message}`);
        }
    };

    const adicionarSala = async (novaSala) => {
        try {
            const response = await fetch(`${API_BASE_URL}/sala`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(novaSala),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Erro ao cadastrar sala.");
            }

            alert("Sala cadastrada com sucesso!");
            fetchSalas(); 
            limparFormulario();
        } catch (error) {
            console.error("Erro ao cadastrar sala:", error);
            alert(`Erro ao cadastrar sala: ${error.message}`);
        }
    };

    const editarSala = async (id, dadosAtualizados) => {
        try {
            const response = await fetch(`${API_BASE_URL}/sala/${id}`, {
                method: "PATCH", 
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(dadosAtualizados),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Erro ao editar sala.");
            }

            alert("Sala editada com sucesso!");
            fetchSalas(); 
            limparFormulario(); 
            setIsEditing(false);
            setSalaIdEmEdicao(null);
        } catch (error) {
            console.error("Erro ao editar sala:", error);
            alert(`Erro ao editar sala: ${error.message}`);
        }
    };

    const removerSala = async (id) => {
        if (!window.confirm("Tem certeza que deseja remover esta sala?")) {
            return;
        }
        try {
            const response = await fetch(`${API_BASE_URL}/sala/${id}`, {
                method: "DELETE",
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Erro ao remover sala.");
            }

            alert("Sala removida com sucesso!");
            fetchSalas(); 
        } catch (error) {
            console.error("Erro ao remover sala:", error);
            alert(`Erro ao remover sala: ${error.message}`);
        }
    };

    const handleEditarClick = (sala) => {
        setNumero(sala.numero.toString()); 
        setCapacidade(sala.capacidade.toString()); 
        setTipo(sala.tipo);
        setSalaIdEmEdicao(sala.id);
        setIsEditing(true); 
    };
    const limparFormulario = () => {
        setNumero("");
        setCapacidade("");
        setTipo("");
        setSalaIdEmEdicao(null);
        setIsEditing(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault(); 

        const dadosSala = {
            numero,
            capacidade, 
            tipo,
        };

        if (isEditing && salaIdEmEdicao) {
            await editarSala(salaIdEmEdicao, dadosSala);
        } else {
            await adicionarSala(dadosSala);
        }
    };
    useEffect(() => {
        fetchSalas();
    }, []); 

    return (
        <div>
            <h1>Gerenciamento de Salas</h1>

            <h2>{isEditing ? "Editar Sala" : "Cadastrar Nova Sala"}</h2>
            <form onSubmit={handleSubmit}>
                <Input
                    id="numero"
                    type="text"
                    label="Número da Sala"
                    value={numero}
                    onChange={(e) => setNumero(e.target.value)}
                    required
                />
                <Input
                    id="capacidade"
                    label="Capacidade"
                    type="text"
                    value={capacidade}
                    onChange={(e) => setCapacidade(e.target.value)}
                    required
                />
                <Select
                    id="tipo"
                    label="Tipo de Sala"
                    value={tipo}
                    onChange={(e) => setTipo(e.target.value)}
                    options={[
                        { value: "3D", label: "3D" },
                        { value: "2D", label: "2D" },
                        { value: "IMAX", label: "IMAX" },
                    ]}
                    required
                />
                <Button type="submit"
                text={isEditing ? "Salvar Edição" : "Salvar Sala"}/>
            </form>

            <hr />


            <h2>Salas Cadastradas</h2>
            {salas.length === 0 ? (
                <p>Nenhuma sala cadastrada.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Número</th>
                            <th>Capacidade</th>
                            <th>Tipo</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {salas.map((salaItem) => ( // Renomeado para salaItem para evitar conflito com o estado 'salas'
                            <tr key={salaItem.id}>
                                <td>{salaItem.id}</td>
                                <td>{salaItem.numero}</td>
                                <td>{salaItem.capacidade}</td>
                                <td>{salaItem.tipo}</td>
                                <td>
                                    <Button onClick={() => handleEditarClick(salaItem)}
                                        text="Editar"/>
                                    <Button onClick={() => removerSala(salaItem.id)}
                                        text="Remove"/>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}