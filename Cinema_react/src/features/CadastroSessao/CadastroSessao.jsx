import { useState, useEffect } from "react";
import { Input } from "../../components/Input/input";
import { Button } from "../../components/Botao/botao";
import { Select } from "../../components/Select/select";


export function CadastroSessao() {
    const [filmes, setFilmes] = useState([]);
    const [salas, setSalas] = useState([]);
    const [filmeNome, setFilmeNome] = useState("");
    const [salaNum, setSalaNum] = useState("");
    const [dataHora, setDataHora] = useState(""); 
    const [preco, setPreco] = useState("");
    const [idioma, setIdioma] = useState("");
    const [formato, setFormato] = useState("");

    const [sessoes, setSessoes] = useState([]); 
    const [sessaoIdEmEdicao, setSessaoIdEmEdicao] = useState(null); 
    const [isEditing, setIsEditing] = useState(false); 

    const API_BASE_URL = "http://localhost:3000"; 


    const fetchFilmes = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/filme`);
            if (!response.ok) {
                throw new Error("Erro ao buscar filmes");
            }
            const data = await response.json();
            setFilmes(data);
        } catch (error) {
            console.error("Erro ao carregar filmes:", error.message);
            alert(`Erro ao carregar filmes: ${error.message}`);
        }
    };

    const fetchSalas = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/sala`);
            if (!response.ok) {
                throw new Error("Erro ao buscar salas");
            }
            const data = await response.json();
            setSalas(data);
        } catch (error) {
            console.error("Erro ao carregar salas:", error.message);
            alert(`Erro ao carregar salas: ${error.message}`);
        }
    };

    // Busca todas as sessões para a tabela
    const fetchSessoes = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/sessao`);
            if (!response.ok) {
                throw new Error("Erro ao buscar sessões");
            }
            const data = await response.json();
            setSessoes(data);
        } catch (error) {
            console.error("Erro ao carregar sessões:", error.message);
            alert(`Erro ao carregar sessões: ${error.message}`);
        }
    };

    useEffect(() => {
        fetchFilmes();
        fetchSalas();
        fetchSessoes(); // Carrega as sessões ao iniciar
    }, []);

    // Função para adicionar uma nova sessão
    const adicionarSessao = async (novaSessao) => {
        try {
            const response = await fetch(`${API_BASE_URL}/sessao`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(novaSessao),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Erro ao cadastrar sessão');
            }

            alert("Sessão cadastrada com sucesso!");
            fetchSessoes(); // Atualiza a lista de sessões
            limparFormulario(); // Limpa o formulário
        } catch (error) {
            console.error("Erro ao cadastrar sessão:", error);
            alert(`Erro ao cadastrar sessão: ${error.message}`);
        }
    };

    // Função para editar uma sessão existente
    const editarSessao = async (id, dadosAtualizados) => {
        try {
            const response = await fetch(`${API_BASE_URL}/sessao/${id}`, {
                method: 'PATCH', // Usamos PATCH para atualização parcial
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(dadosAtualizados),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Erro ao editar sessão.');
            }

            alert('Sessão editada com sucesso!');
            fetchSessoes();
            limparFormulario();
            setIsEditing(false); 
            setSessaoIdEmEdicao(null); 
        } catch (error) {
            console.error('Erro ao editar sessão:', error);
            alert(`Erro ao editar sessão: ${error.message}`);
        }
    };

    const removerSessao = async (id) => {
        if (!window.confirm('Tem certeza que deseja remover esta sessão?')) {
            return;
        }
        try {
            const response = await fetch(`${API_BASE_URL}/sessao/${id}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Erro ao remover sessão.');
            }

            alert('Sessão removida com sucesso!');
            fetchSessoes(); // Atualiza a lista
        } catch (error) {
            console.error('Erro ao remover sessão:', error);
            alert(`Erro ao remover sessão: ${error.message}`);
        }
    };


    const handleEditarClick = (sessao) => {
        setFilmeNome(sessao.filmeNome);
        setSalaNum(sessao.salaNum); 
        const date = new Date(sessao.dataHora);
        const formattedDate = date.toISOString().slice(0, 16); 
        setDataHora(formattedDate);
        setPreco(sessao.preco.toString()); 
        setIdioma(sessao.idioma);
        setFormato(sessao.formato);

        setSessaoIdEmEdicao(sessao.id); 
        setIsEditing(true); 
    };

    const limparFormulario = () => {
        setFilmeNome("");
        setSalaNum("");
        setDataHora("");
        setPreco("");
        setIdioma("");
        setFormato("");
        setSessaoIdEmEdicao(null);
        setIsEditing(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const dadosSessao = {
            filmeNome,
            salaNum,
            dataHora: new Date(dataHora), 
            preco: parseFloat(preco), 
            idioma,
            formato,
        };

        if (isEditing && sessaoIdEmEdicao) {
            await editarSessao(sessaoIdEmEdicao, dadosSessao);
        } else {
            await adicionarSessao(dadosSessao);
        }
    };

    const filmeOptions = filmes.map((filme) => ({
        value: filme.titulo,
        label: filme.titulo,
    }));

    const salaOptions = salas.map((sala) => ({
        value: sala.numero,
        label: `Sala ${sala.numero} (${sala.tipo}, Cap: ${sala.capacidade})`,
    }));


    return (
        <div>
            <h1>Gerenciamento de Sessões</h1>

            <h2>{isEditing ? "Editar Sessão" : "Cadastrar Nova Sessão"}</h2>
            <form onSubmit={handleSubmit}>
                <Select
                    id="filme"
                    label="Filme"
                    value={filmeNome}
                    onChange={(e) => setFilmeNome(e.target.value)}
                    options={filmeOptions}
                    required
                />
                <Select
                    id="sala"
                    label="Sala"
                    value={salaNum}
                    onChange={(e) => setSalaNum(e.target.value)}
                    options={salaOptions}
                    required
                />
                <Input
                    id="dataHora"
                    label="Data e Hora"
                    type="datetime-local"
                    value={dataHora}
                    onChange={(e) => setDataHora(e.target.value)}
                    required
                />
                <Input
                    id="preco"
                    label="Preço"
                    type="number"
                    value={preco}
                    onChange={(e) => setPreco(e.target.value)}
                    required
                />
                <Select
                    id="idioma"
                    label="Selecione o Idioma"
                    value={idioma}
                    onChange={(e) => setIdioma(e.target.value)}
                    options={[
                        { value: "Legendado", label: "Legendado" },
                        { value: "Dublado", label: "Dublado" },
                    ]}
                    required
                />
                <Select
                    id="formato"
                    label="Selecione o Formato"
                    value={formato}
                    onChange={(e) => setFormato(e.target.value)}
                    options={[
                        { value: "2D", label: "2D" },
                        { value: "3D", label: "3D" },
                        { value: "IMAX", label: "IMAX" },
                    ]}
                    required
                />
                <Button text={isEditing ? "Salvar Edição" : "Cadastrar Sessão"} type="submit" />
                {isEditing && (
                    <Button text="Cancelar Edição" type="button" onClick={limparFormulario} />
                )}
                {!isEditing && (
                    <Button text="Limpar Formulário" type="button" onClick={limparFormulario} />
                )}
            </form>


            <h2>Sessões Cadastradas</h2>
            {sessoes.length === 0 ? (
                <p>Nenhuma sessão cadastrada.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Filme</th>
                            <th>Sala</th>
                            <th>Data e Hora</th>
                            <th>Preço</th>
                            <th>Idioma</th>
                            <th>Formato</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sessoes.map((sessao) => (
                            <tr key={sessao.id}>
                                <td>{sessao.id}</td>
                                <td>{sessao.filmeNome}</td>
                                <td>{sessao.salaNum}</td>
                                {/* Formate a data para exibição, se necessário */}
                                <td>{new Date(sessao.dataHora).toLocaleString('pt-BR')}</td>
                                <td>R$ {sessao.preco.toFixed(2)}</td>
                                <td>{sessao.idioma}</td>
                                <td>{sessao.formato}</td>
                                <td>
                                    <button onClick={() => handleEditarClick(sessao)}>
                                        Editar
                                    </button>
                                    <button onClick={() => removerSessao(sessao.id)}>
                                        Remover
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}