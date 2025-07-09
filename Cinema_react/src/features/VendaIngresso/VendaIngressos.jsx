import { useState, useEffect } from "react";
import { Input } from "../../components/Input/input";
import { Button } from "../../components/Botao/botao";
import { Select } from "../../components/Select/select";

export function VendaIngressos() {
    // Estados para os inputs do formulário
    const [cliente, setCliente] = useState("");
    const [cpf, setCpf] = useState("");
    const [assento, setAssento] = useState("");
    const [pagamento, setPagamento] = useState("");
    const [sessaoId, setSessaoSelecionadaId] = useState("");

    // Estados para carregar dados de outras entidades e para gerenciar a tabela de ingressos
    const [sessoes, setSessoes] = useState([]); // Lista de sessões disponíveis
    const [ingressos, setIngressos] = useState([]); // Lista de ingressos cadastrados

    // Estados para o modo de edição
    const [ingressoIdEmEdicao, setIngressoIdEmEdicao] = useState(null);
    const [isEditing, setIsEditing] = useState(false);

    const API_BASE_URL = "http://localhost:3000";

    // --- Funções de Requisição ao Backend ---

    // Busca todas as sessões para preencher o Select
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

    // Busca todos os ingressos para preencher a tabela
    const fetchIngressos = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/ingresso`);
            if (!response.ok) {
                throw new Error("Erro ao buscar ingressos");
            }
            const data = await response.json();
            setIngressos(data);
        } catch (error) {
            console.error("Erro ao carregar ingressos:", error.message);
            alert(`Erro ao carregar ingressos: ${error.message}`);
        }
    };

    // Efeito para carregar dados iniciais ao montar o componente
    useEffect(() => {
        fetchSessoes();
        fetchIngressos();
    }, []);

    // Função para adicionar um novo ingresso
    const adicionarIngresso = async (novoIngresso) => {
        try {
            const response = await fetch(`${API_BASE_URL}/ingresso`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(novoIngresso),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Erro ao cadastrar ingresso');
            }

            alert("Ingresso cadastrado com sucesso!");
            fetchIngressos();
            limparFormulario();
        } catch (error) {
            console.error("Erro ao cadastrar ingresso:", error);
            alert(`Erro ao cadastrar ingresso: ${error.message}`);
        }
    };

    // Função para editar um ingresso existente
    const editarIngresso = async (id, dadosAtualizados) => {
        try {
            const response = await fetch(`${API_BASE_URL}/ingresso/${id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(dadosAtualizados),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Erro ao editar ingresso.');
            }

            alert('Ingresso editado com sucesso!');
            fetchIngressos();
            limparFormulario();
            setIsEditing(false);
            setIngressoIdEmEdicao(null);
        } catch (error) {
            console.error('Erro ao editar ingresso:', error);
            alert(`Erro ao editar ingresso: ${error.message}`);
        }
    };

    // Função para remover um ingresso
    const removerIngresso = async (id) => {
        if (!window.confirm('Tem certeza que deseja remover este ingresso?')) {
            return;
        }
        try {
            const response = await fetch(`${API_BASE_URL}/ingresso/${id}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Erro ao remover ingresso.');
            }

            alert('Ingresso removido com sucesso!');
            fetchIngressos();
        } catch (error) {
            console.error('Erro ao remover ingresso:', error);
            alert(`Erro ao remover ingresso: ${error.message}`);
        }
    };

    // --- Funções de Gerenciamento do Formulário e Modo de Edição ---

    // Função para preencher o formulário quando o botão "Editar" é clicado
    const handleEditarClick = (ingresso) => {
        setCliente(ingresso.cliente);
        setCpf(ingresso.cpf);
        setAssento(ingresso.assento);
        setPagamento(ingresso.pagamento);
        // Garante que o sessaoId seja uma string, pois o valor do Select é sempre string
        setSessaoSelecionadaId(ingresso.sessaoId.toString());

        setIngressoIdEmEdicao(ingresso.id);
        setIsEditing(true);
    };

    // Função para limpar os campos do formulário e redefinir o modo
    const limparFormulario = () => {
        setCliente("");
        setCpf("");
        setAssento("");
        setPagamento("");
        setSessaoSelecionadaId("");
        setIngressoIdEmEdicao(null);
        setIsEditing(false);
    };

    // Lida com o envio do formulário (cadastro ou edição)
    const handleSubmit = async (e) => {
        e.preventDefault();

        const dadosIngresso = {
            cliente,
            sessaoId: sessaoId, // Converte para número inteiro antes de enviar
            cpf,
            assento,
            pagamento,
        };

        if (isEditing && ingressoIdEmEdicao) {
            await editarIngresso(ingressoIdEmEdicao, dadosIngresso);
        } else {
            await adicionarIngresso(dadosIngresso);
        }
    };

    // Opções de sessões para o Select
    const sessaoOptions = sessoes.map((s) => ({
        value: s.id.toString(), // Garante que o valor seja string para o Select
        label: `${s.filmeNome ?? 'Filme Desconhecido'} - Sala ${s.salaNum ?? 'Desconhecida'} - ${new Date(
            s.dataHora
        ).toLocaleString("pt-BR")}`,
    }));

    // Função auxiliar para encontrar os detalhes da sessão pelo ID (para a tabela)
    const getSessaoDetails = (sessaoId) => {
        const sessao = sessoes.find(s => s.id === sessaoId);
        if (!sessao) return "Sessão Desconhecida";

        // Formata a data e hora para exibição
        const formattedDateTime = new Date(sessao.dataHora).toLocaleString('pt-BR', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false // Formato 24h
        });

        return `${sessao.filmeNome} - Sala ${sessao.salaNum} (${formattedDateTime})`;
    };

    return (
        <div>
            <h1>Gerenciamento de Ingressos</h1>

            {/* --- Formulário de Cadastro/Edição --- */}
            <h2>{isEditing ? "Editar Ingresso" : "Vender Novo Ingresso"}</h2>
            <form onSubmit={handleSubmit}>
                <Select
                    id="sessao"
                    label="Selecione a Sessão"
                    value={sessaoId}
                    onChange={(e) => setSessaoSelecionadaId(e.target.value)}
                    options={sessaoOptions}
                    required
                />

                <Input
                    id="cliente"
                    label="Nome do Cliente"
                    value={cliente}
                    onChange={(e) => setCliente(e.target.value)}
                    required
                />
                <Input
                    id="cpf"
                    label="CPF"
                    value={cpf}
                    onChange={(e) => setCpf(e.target.value)}
                    required
                />
                <Input
                    id="assento"
                    label="Assento"
                    value={assento}
                    onChange={(e) => setAssento(e.target.value)}
                    required
                />
                <Select
                    id="pagamento"
                    label="Forma de Pagamento"
                    value={pagamento}
                    onChange={(e) => setPagamento(e.target.value)}
                    options={[
                        { value: "Cartão de Crédito", label: "Cartão de Crédito" },
                        { value: "Cartão de Débito", label: "Cartão de Débito" },
                        { value: "Pix", label: "Pix" },
                    ]}
                    required
                />

                <Button
                    text={isEditing ? "Salvar Edição" : "Vender Ingresso"}
                    type="submit"
                />
                {isEditing && (
                    <Button text="Cancelar Edição" type="button" onClick={limparFormulario} />
                )}
                {!isEditing && (
                    <Button text="Limpar Formulário" type="button" onClick={limparFormulario} />
                )}
            </form>

            ---

            {/* --- Tabela de Ingressos Integrada --- */}
            <h2>Ingressos Vendidos</h2>
            {ingressos.length === 0 ? (
                <p>Nenhum ingresso vendido.</p>
            ) : (
                <table className="table table-striped" id="tabelaIngresso">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Cliente</th>
                            <th>CPF</th>
                            <th>Sessão</th>
                            <th>Assento</th>
                            <th>Pagamento</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {ingressos.map((ingresso) => (
                            <tr key={ingresso.id}>
                                <td>{ingresso.id}</td>
                                <td>{ingresso.cliente}</td>
                                <td>{ingresso.cpf}</td>
                                {/* Usamos getSessaoDetails para exibir o nome do filme e sala */}
                                <td>{getSessaoDetails(ingresso.sessaoId)}</td>
                                <td>{ingresso.assento}</td>
                                <td>{ingresso.pagamento}</td>
                                <td>
                                    {/* CORREÇÃO APLICADA AQUI: Passando o objeto ingresso completo */}
                                    <button onClick={() => handleEditarClick(ingresso)} className="btn btn-warning">Editar</button>
                                    <button onClick={() => removerIngresso(ingresso.id)} className="btn btn-danger">Excluir</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}