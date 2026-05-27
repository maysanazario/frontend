// src/components/Proprietario/ListProprietario.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const ListProprietario = () => {
    const [proprietarios, setProprietarios] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProprietarios();
    }, []);

    const fetchProprietarios = async () => {
        try {
            const res = await axios.get("http://localhost:8081/proprietario");
            setProprietarios(res.data);
            setLoading(false);
        } catch (err) {
            console.log(err);
            setLoading(false);
            alert("Erro ao carregar proprietários");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Tem certeza que deseja excluir este proprietário?")) {
            try {
                await axios.delete(`http://localhost:8081/proprietario/${id}`);
                fetchProprietarios();
                alert("Proprietário excluído com sucesso!");
            } catch (err) {
                console.log(err);
                alert("Erro ao excluir proprietário");
            }
        }
    };

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ height: "50vh" }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Carregando...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="container-fluid px-4">
            {/* Header com título e botão */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1 className="h3 mb-0 text-gray-800">Proprietários</h1>
                    <p className="text-muted mt-1">Gerencie os proprietários cadastrados no sistema</p>
                </div>
                <Link to="/addProprietario" className="btn btn-primary">
                    <i className="bi bi-plus-lg me-2"></i>Novo Proprietário
                </Link>
            </div>

            {/* Card da tabela */}
            <div className="card shadow-sm border-0 rounded-3">
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="bg-light">
                                <tr>
                                    <th className="px-4 py-3" style={{ width: "80px" }}>ID</th>
                                    <th className="px-4 py-3">Nome</th>
                                    <th className="px-4 py-3">CPF</th>
                                    <th className="px-4 py-3">Data Cadastro</th>
                                    <th className="px-4 py-3">Data Alteração</th>
                                    <th className="px-4 py-3 text-center" style={{ width: "120px" }}>Ações</th>
                                </tr>
                            </thead>
                            <tbody>
                                {proprietarios.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="text-center py-5">
                                            <i className="bi bi-inbox fs-1 text-muted"></i>
                                            <p className="text-muted mt-2">Nenhum proprietário cadastrado</p>
                                            <Link to="/addProprietario" className="btn btn-sm btn-primary mt-2">
                                                <i className="bi bi-plus-lg me-1"></i>Adicionar
                                            </Link>
                                        </td>
                                    </tr>
                                ) : (
                                    proprietarios.map((proprietario) => (
                                        <tr key={proprietario.id_proprietario}>
                                            <td className="px-4 py-3 fw-semibold">#{proprietario.id_proprietario}</td>
                                            <td className="px-4 py-3">{proprietario.nome}</td>
                                            <td className="px-4 py-3">{proprietario.cpf}</td>
                                            <td className="px-4 py-3">{new Date(proprietario.createdAt).toLocaleDateString('pt-BR')}</td>
                                            <td className="px-4 py-3">{new Date(proprietario.updatedAt).toLocaleDateString('pt-BR')}</td>
                                            <td className="px-4 py-3 text-center">
                                                <div className="btn-group gap-1">
                                                    <Link
                                                        to={`/readProprietario/${proprietario.id_proprietario}`}
                                                        className="btn btn-sm btn-outline-info"
                                                        title="Visualizar"
                                                    >
                                                        <i className="bi bi-eye"></i>
                                                    </Link>
                                                    <Link
                                                        to={`/updateProprietario/${proprietario.id_proprietario}`}
                                                        className="btn btn-sm btn-outline-warning"
                                                        title="Editar"
                                                    >
                                                        <i className="bi bi-pencil"></i>
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(proprietario.id_proprietario)}
                                                        className="btn btn-sm btn-outline-danger"
                                                        title="Excluir"
                                                    >
                                                        <i className="bi bi-trash"></i>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ListProprietario;