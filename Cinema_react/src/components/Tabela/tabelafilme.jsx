// ../../components/Tabela/tabelafilme.jsx
import React from 'react';

export function TabelaFilme({ filmes, onEdit, onDelete }) { // Recebe filmes, onEdit e onDelete como props
    return (
        <div>
            <h2>Lista de Filmes</h2>
            {filmes.length === 0 ? (
                <p>Nenhum filme cadastrado.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Título</th>
                            <th>Gênero</th>
                            <th>Ano</th>
                            <th>Classificação</th>
                            <th>Descrição</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filmes.map((filme) => (
                            <tr key={filme.id}>
                                <td>{filme.id}</td>
                                <td>{filme.titulo}</td>
                                <td>{filme.genero}</td>
                                <td>{filme.ano}</td>
                                <td>{filme.classif}</td>
                                <td>{filme.desc}</td>
                                <td>
                                    <button onClick={() => onEdit(filme)}>
                                        Editar
                                    </button>
                                    <button onClick={() => onDelete(filme.id)}>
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