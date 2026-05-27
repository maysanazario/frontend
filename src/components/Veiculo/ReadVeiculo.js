// src/components/Veiculo/ReadVeiculo.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";

const ReadVeiculo = () => {
    const { id } = useParams();
    const [veiculo, setVeiculo] = useState(null);
    const [proprietario, setProprietario] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchVeiculo = async () => {
            try {
                const res = await axios.get(`http://localhost:8081/veiculo/${id}`);
                setVeiculo(res.data);
                
                // Buscar dados do proprietário
                if (res.data.fk_proprietario) {
                    const propRes = await axios.get(`http://localhost:8081/proprietario/${res.data.fk_proprietario}`);
                    setProprietario(propRes.data);
                }
                setLoading(false);
            } catch (err) {
                console.log(err);
                setLoading(false);
                alert("Erro ao carregar dados do veículo");
            }
        };
        fetchVeiculo();
    }, [id]);

    const formatarMensalidade = (valor) => {
        if (!valor) return "R$ 0,00";
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(valor);
    };

    if (loading) {
        return (
            <div className="container text-center mt-5">
                <div className="spinner-border text-primary" style={{ width: "3rem", height: "3rem" }}></div>
                <h3 className="mt-3">Carregando detalhes...</h3>
            </div>
        );
    }

    if (!veiculo) {
        return (
            <div className="container text-center mt-5">
                <div className="alert alert-danger">
                    <h3>Veículo não encontrado!</h3>
                    <Link to="/veiculo" className="btn btn-primary mt-3">Voltar para lista</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container mt-4">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="card shadow-lg border-0 rounded-4">
                        <div className="card-header text-white text-center rounded-top-4" 
                             style={{ background: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)" }}>
                            <h2 className="m-0">
                                🚘 Detalhes do Veículo
                            </h2>
                            <p className="m-0 opacity-75">Informações completas do veículo e proprietário</p>
                        </div>
                        <div className="card-body p-4">
                            <div className="row mb-4">
                                <div className="col-md-6">
                                    <div className="border rounded-3 p-3 bg-light">
                                        <h4 className="text-primary mb-3">Informações do Veículo</h4>
                                        <table className="table table-borderless">
                                            <tbody>
                                                <tr>
                                                    <th width="40%">ID:</th>
                                                    <td className="fw-bold">#{veiculo.id_veiculo}</td>
                                                </tr>
                                                <tr>
                                                    <th>Placa:</th>
                                                    <td><span className="badge bg-dark fs-6">{veiculo.placa}</span></td>
                                                </tr>
                                                <tr>
                                                    <th>Ano:</th>
                                                    <td>{veiculo.ano}</td>
                                                </tr>
                                                <tr>
                                                    <th>Mensalidade:</th>
                                                    <td className="text-success fw-bold fs-5">{formatarMensalidade(veiculo.mensalidade)}</td>
                                                </tr>
                                                <tr>
                                                    <th>Data Cadastro:</th>
                                                    <td>{new Date(veiculo.createdAt).toLocaleString('pt-BR')}</td>
                                                </tr>
                                                <tr>
                                                    <th>Última Alteração:</th>
                                                    <td>{new Date(veiculo.updatedAt).toLocaleString('pt-BR')}</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="border rounded-3 p-3 bg-light">
                                        <h4 className="text-success mb-3">Proprietário</h4>
                                        {proprietario ? (
                                            <table className="table table-borderless">
                                                <tbody>
                                                    <tr>
                                                        <th width="40%">ID:</th>
                                                        <td>#{proprietario.id_proprietario}</td>
                                                    </tr>
                                                    <tr>
                                                        <th>Nome:</th>
                                                        <td className="fw-bold">{proprietario.nome}</td>
                                                    </tr>
                                                    <tr>
                                                        <th>CPF:</th>
                                                        <td>{proprietario.cpf}</td>
                                                    </tr>
                                                    <tr>
                                                        <th>Cadastro:</th>
                                                        <td>{new Date(proprietario.createdAt).toLocaleDateString('pt-BR')}</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        ) : (
                                            <p className="text-muted">Carregando dados do proprietário...</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                            
                            <div className="d-flex justify-content-center gap-3">
                                <Link to={`/updateVeiculo/${veiculo.id_veiculo}`} className="btn btn-warning btn-lg">
                                    ✏️ Editar Veículo
                                </Link>
                                <Link to="/veiculo" className="btn btn-secondary btn-lg">
                                    ↩️ Voltar para Lista
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReadVeiculo;