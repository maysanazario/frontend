// src/components/Veiculo/ListVeiculo.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const ListVeiculo = () => {
    const [veiculos, setVeiculos] = useState([]);
    const [proprietarios, setProprietarios] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const veiculosRes = await axios.get("http://localhost:8081/veiculo");
                setVeiculos(veiculosRes.data);
                
                const propRes = await axios.get("http://localhost:8081/proprietario");
                const propMap = {};
                propRes.data.forEach(prop => {
                    propMap[prop.id_proprietario] = prop;
                });
                setProprietarios(propMap);
                setLoading(false);
            } catch (err) {
                console.log(err);
                setLoading(false);
                alert("Erro ao carregar veículos");
            }
        };
        fetchData();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm("Tem certeza que deseja excluir este veículo?")) {
            try {
                await axios.delete(`http://localhost:8081/veiculo/${id}`);
                setVeiculos(veiculos.filter(v => v.id_veiculo !== id));
                alert("Veículo excluído com sucesso!");
            } catch (err) {
                console.log(err);
                alert("Erro ao excluir veículo");
            }
        }
    };

    const formatarMoeda = (valor) => {
        return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valor);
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
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1 className="h3 mb-0 text-gray-800">Veículos</h1>
                    <p className="text-muted mt-1">Gerencie os veículos cadastrados no sistema</p>
                </div>
                <Link to="/addVeiculo" className="btn btn-primary">
                    <i className="bi bi-plus-lg me-2"></i>Novo Veículo
                </Link>
            </div>

            {/* Tabela */}
            <div className="card shadow-sm border-0 rounded-3">
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="bg-light">
                                <tr>
                                    <th className="px-4 py-3">ID</th>
                                    <th className="px-4 py-3">Placa</th>
                                    <th className="px-4 py-3">Ano</th>
                                    <th className="px-4 py-3">Mensalidade</th>
                                    <th className="px-4 py-3">Proprietário</th>
                                    <th className="px-4 py-3 text-center">Ações</th>
                                </tr>
                            </thead>
                            <tbody>
                                {veiculos.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="text-center py-5">
                                            <i className="bi bi-inbox fs-1 text-muted"></i>
                                            <p className="text-muted mt-2">Nenhum veículo cadastrado</p>
                                            <Link to="/addVeiculo" className="btn btn-sm btn-primary mt-2">
                                                <i className="bi bi-plus-lg me-1"></i>Adicionar
                                            </Link>
                                        </td>
                                    </tr>
                                ) : (
                                    veiculos.map((veiculo) => {
                                        const prop = proprietarios[veiculo.fk_proprietario];
                                        return (
                                            <tr key={veiculo.id_veiculo}>
                                                <td className="px-4 py-3 fw-semibold">#{veiculo.id_veiculo}</td>
                                                <td className="px-4 py-3">
                                                    <span className="badge bg-secondary">{veiculo.placa}</span>
                                                </td>
                                                <td className="px-4 py-3">{veiculo.ano}</td>
                                                <td className="px-4 py-3 text-success fw-semibold">{formatarMoeda(veiculo.mensalidade)}</td>
                                                <td className="px-4 py-3">{prop?.nome || "N/A"}</td>
                                                <td className="px-4 py-3 text-center">
                                                    <div className="btn-group gap-1">
                                                        <Link
                                                            to={`/readVeiculo/${veiculo.id_veiculo}`}
                                                            className="btn btn-sm btn-outline-info"
                                                            title="Visualizar"
                                                        >
                                                            <i className="bi bi-eye"></i>
                                                        </Link>
                                                        <Link
                                                            to={`/updateVeiculo/${veiculo.id_veiculo}`}
                                                            className="btn btn-sm btn-outline-warning"
                                                            title="Editar"
                                                        >
                                                            <i className="bi bi-pencil"></i>
                                                        </Link>
                                                        <button
                                                            onClick={() => handleDelete(veiculo.id_veiculo)}
                                                            className="btn btn-sm btn-outline-danger"
                                                            title="Excluir"
                                                        >
                                                            <i className="bi bi-trash"></i>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ListVeiculo;