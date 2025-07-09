import { useState, useEffect } from "react";
import { Input } from "../../components/Input/input";
import { Button } from "../../components/Botao/botao";
import { Select } from "../../components/Select/select";
import { TabelaFilme } from "../../components/Tabela/tabelafilme"; // Importando a tabela de filmes

export function CadastroFilme() {
    const [titulo, setTitulo] = useState("");
    const [desc, setDesc] = useState("");
    const [genero, setGenero] = useState("");
    const [anoLancamento, setAnoLancamento] = useState(""); // Formato 'YYYY-MM-DD'
    const [classif, setClassif] = useState("");


    const [filmes, setFilmes] = useState([]);
    const [filmeIdEmEdicao, setFilmeIdEmEdicao] = useState(null);
    const [isEditing, setIsEditing] = useState(false);

    const API_BASE_URL = "http://localhost:3000";


    const fetchFilmes = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/filme`);
            if (!response.ok) {
                throw new Error("Erro ao buscar filmes.");
            }
            const data = await response.json();
            setFilmes(data); // Atualiza o estado 'filmes' com os dados recebidos
        } catch (error) {
            console.error("Erro ao carregar filmes:", error.message);
            alert(`Erro ao carregar filmes: ${error.message}`);
        }
    };
    const adicionarFilme = async (novoFilme) => {
        try {
            const response = await fetch(`${API_BASE_URL}/filme`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(novoFilme),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Erro ao cadastrar filme');
            }

            alert("Filme cadastrado com sucesso!");
            fetchFilmes(); // Recarrega a lista de filmes
            limparFormulario(); // Limpa os campos do formulário
        } catch (error) {
            console.error("Erro ao cadastrar filme:", error);
            alert(`Erro ao cadastrar filme: ${error.message}`);
        }
    };
    const editarFilme = async (id, dadosAtualizados) => {
        try {
            const response = await fetch(`${API_BASE_URL}/filme/${id}`, {
                method: 'PATCH', 
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(dadosAtualizados),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Erro ao editar filme.');
            }

            alert('Filme editado com sucesso!');
            fetchFilmes(); 
            limparFormulario(); 
            setIsEditing(false); 
            setFilmeIdEmEdicao(null); 
        } catch (error) {
            console.error('Erro ao editar filme:', error);
            alert(`Erro ao editar filme: ${error.message}`);
        }
    };

    // Função para remover um filme
    const removerFilme = async (id) => {
        if (!window.confirm('Tem certeza que deseja remover este filme?')) {
            return;
        }
        try {
            const response = await fetch(`${API_BASE_URL}/filme/${id}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Erro ao remover filme.');
            }

            alert('Filme removido com sucesso!');
            fetchFilmes(); // Atualiza a lista
        } catch (error) {
            console.error('Erro ao remover filme:', error);
            alert(`Erro ao remover filme: ${error.message}`);
        }
    };

    // --- Funções de Gerenciamento do Formulário e Modo de Edição ---

    // Função para preencher o formulário quando o botão "Editar" é clicado
    const handleEditarClick = (filme) => {
        // Preenche os inputs com os dados do filme
        setTitulo(filme.titulo);
        setDesc(filme.desc);
        setGenero(filme.genero);
        // Converte o ano para o formato 'YYYY-MM-DD' esperado pelo input type="date"
        setAnoLancamento(filme.ano ? `${filme.ano}-01-01` : "");
        setClassif(filme.classif);

        setFilmeIdEmEdicao(filme.id);
        setIsEditing(true); 
    };

    const limparFormulario = () => {
        setTitulo("");
        setDesc("");
        setGenero("");
        setAnoLancamento("");
        setClassif("");
        setFilmeIdEmEdicao(null);
        setIsEditing(false);
    };

    // Função para lidar com o envio do formulário (Adicionar ou Editar)
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Extrai o ano do formato 'YYYY-MM-DD' para apenas o ano (ex: 2023)
        const anoConvertido = anoLancamento ? parseInt(anoLancamento.substring(0, 4)) : null;

        const dadosFilme = {
            titulo,
            desc,
            genero,
            ano: anoConvertido, // Passa o ano convertido
            classif,
        };

        if (isEditing && filmeIdEmEdicao) {
            // Se estiver em modo de edição e houver um ID, chama a função de edição
            await editarFilme(filmeIdEmEdicao, dadosFilme);
        } else {
            // Caso contrário, chama a função de adição
            await adicionarFilme(dadosFilme);
        }
    };

  
    useEffect(() => {
        fetchFilmes();
    }, []); 

    return (
        <div>
            {/* Formulário de Cadastro/Edição */}
            <h2>{isEditing ? "Editar Filme" : "Cadastrar Novo Filme"}</h2>
            <form onSubmit={handleSubmit}>
                <Input
                    id="titulo"
                    label="Título"
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                    required
                />
                <Select
                    id="genero"
                    label="Gênero"
                    value={genero}
                    onChange={(e) => setGenero(e.target.value)}
                    options={[
                        { value: "acao", label: "Ação" },
                        { value: "comedia", label: "Comédia" },
                        { value: "drama", label: "Drama" },
                        { value: "terror", label: "Terror" },
                        { value: "ficcao", label: "Ficção Científica" }, // Adicionado para exemplo
                        { value: "animacao", label: "Animação" },     // Adicionado para exemplo
                    ]}
                    required
                />
                <Input
                    id="anoLancamento"
                    type="date"
                    label="Ano de Lançamento"
                    value={anoLancamento}
                    onChange={(e) => setAnoLancamento(e.target.value)}
                    required
                />

                <Input
                    id="desc"
                    type="textarea"
                    label="Descrição"
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                />
                <Select
                    id="classif"
                    label="Classificação"
                    value={classif}
                    onChange={(e) => setClassif(e.target.value)}
                    options={[
                        { value: "Livre", label: "Livre" },
                        { value: "10 anos", label: "10 anos" },
                        { value: "14 anos", label: "14 anos" },
                        { value: "16 anos", label: "16 anos" },
                        { value: "18 anos", label: "18 anos" },
                    ]}
                    required
                />
                <Button type="submit"
                text={isEditing ? "Salvar Edição" : "Salvar Filme"}/>
                
            </form>

            <hr />
            <TabelaFilme
                filmes={filmes} 
                onEdit={handleEditarClick}
                onDelete={removerFilme} 
            />
        </div>
    );
}