// src/components/Proprietario/ReadProprietario.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";

const ReadProprietario = () => {
    const { id } = useParams();
    const [proprietario, setProprietario] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProprietario = async () => {
            try {
                const res = await axios.get(`http://localhost:8081/proprietario/${id}`);
                setProprietario(res.data);
                setLoading(false);
            } catch (err) {
                console.log(err);
                setLoading(false);
                alert("Erro ao carregar dados do proprietário");
            }
        };
        fetchProprietario();
    }, [id]);

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ height: "50vh" }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Carregando...</span>
                </div>
            </div>
        );
    }

    if (!proprietario) {
        return (
            <div className="container-fluid px-4 text-center py-5">
                <i className="bi bi-exclamation-triangle fs-1 text-warning"></i>
                <h3 className="mt-3">Proprietário não encontrado</h3>
                <Link to="/proprietario" className="btn btn-primary mt-3">Voltar para lista</Link>
            </div>
        );
    }

    return (
        <div className="container-fluid px-4">
            {/* Cabeçalho */}
            <div className="d-flex align-items-center gap-3 mb-4">
                <Link to="/proprietario" className="btn btn-outline-secondary">
                    <i className="bi bi-arrow-left"></i>
                </Link>
                <div>
                    <h1 className="h3 mb-0 text-gray-800">Detalhes do Proprietário</h1>
                    <p className="text-muted mt-1">Informações completas do cadastro</p>
                </div>
            </div>

            {/* Card de detalhes */}
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="card shadow-sm border-0 rounded-3">
                        <div className="card-body p-4">
                            <div className="row g-4">
                                <div className="col-md-6">
                                    <div className="border-bottom pb-2 mb-3">
                                        <label className="text-muted small text-uppercase fw-semibold">ID</label>
                                        <p className="h5 mb-0">#{proprietario.id_proprietario}</p>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="border-bottom pb-2 mb-3">
                                        <label className="text-muted small text-uppercase fw-semibold">Status</label>
                                        <p className="h5 mb-0">
                                            <span className="badge bg-success">Ativo</span>
                                        </p>
                                    </div>
                                </div>
                                <div className="col-12">
                                    <div className="border-bottom pb-2 mb-3">
                                        <label className="text-muted small text-uppercase fw-semibold">Nome Completo</label>
                                        <p className="h5 mb-0">{proprietario.nome}</p>
                                    </div>
                                </div>
                                <div className="col-12">
                                    <div className="border-bottom pb-2 mb-3">
                                        <label className="text-muted small text-uppercase fw-semibold">CPF</label>
                                        <p className="h5 mb-0">{proprietario.cpf}</p>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="border-bottom pb-2 mb-3">
                                        <label className="text-muted small text-uppercase fw-semibold">Data de Cadastro</label>
                                        <p className="mb-0">{new Date(proprietario.createdAt).toLocaleString('pt-BR')}</p>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="border-bottom pb-2 mb-3">
                                        <label className="text-muted small text-uppercase fw-semibold">Última Alteração</label>
                                        <p className="mb-0">{new Date(proprietario.updatedAt).toLocaleString('pt-BR')}</p>
                                    </div>
                                </div>
                            </div>
                            
                            <hr className="my-4" />
                            
                            <div className="d-flex gap-3 justify-content-end">
                                <Link to="/proprietario" className="btn btn-light">
                                    <i className="bi bi-arrow-left me-2"></i>Voltar
                                </Link>
                                <Link to={`/updateProprietario/${proprietario.id_proprietario}`} className="btn btn-warning">
                                    <i className="bi bi-pencil me-2"></i>Editar
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReadProprietario;