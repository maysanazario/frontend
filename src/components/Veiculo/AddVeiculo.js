// src/components/Veiculo/AddVeiculo.js
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const AddVeiculo = () => {
    const [veiculo, setVeiculo] = useState({
        placa: "",
        ano: "",
        mensalidade: "",
        fk_proprietario: ""
    });
    const [proprietarios, setProprietarios] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProprietarios = async () => {
            try {
                const res = await axios.get("http://localhost:8081/proprietario");
                setProprietarios(res.data);
            } catch (err) {
                console.log(err);
                alert("Erro ao carregar proprietários");
            }
        };
        fetchProprietarios();
    }, []);

    const handleChange = (e) => {
        setVeiculo((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!veiculo.placa || !veiculo.ano || !veiculo.mensalidade || !veiculo.fk_proprietario) {
            alert("Preencha todos os campos!");
            return;
        }
        
        setLoading(true);
        try {
            await axios.post("http://localhost:8081/veiculo", veiculo);
            alert("Veículo cadastrado com sucesso!");
            navigate("/veiculo");
        } catch (err) {
            console.log(err);
            alert("Erro ao cadastrar veículo");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container-fluid px-4">
            {/* Cabeçalho */}
            <div className="d-flex align-items-center gap-3 mb-4">
                <Link to="/veiculo" className="btn btn-outline-secondary">
                    <i className="bi bi-arrow-left"></i>
                </Link>
                <div>
                    <h1 className="h3 mb-0 text-gray-800">Novo Veículo</h1>
                    <p className="text-muted mt-1">Cadastre um novo veículo vinculado a um proprietário</p>
                </div>
            </div>

            {/* Formulário */}
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="card shadow-sm border-0 rounded-3">
                        <div className="card-body p-4">
                            <form onSubmit={handleSubmit}>
                                <div className="mb-4">
                                    <label className="form-label fw-semibold">
                                        <i className="bi bi-credit-card me-2"></i>Placa
                                    </label>
                                    <input 
                                        type="text" 
                                        className="form-control form-control-lg" 
                                        placeholder="Ex: ABC-1234" 
                                        name="placa" 
                                        value={veiculo.placa}
                                        onChange={handleChange} 
                                        required 
                                    />
                                </div>
                                
                                <div className="row g-3 mb-4">
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold">
                                            <i className="bi bi-calendar me-2"></i>Ano
                                        </label>
                                        <input 
                                            type="number" 
                                            className="form-control form-control-lg" 
                                            placeholder="Ex: 2020" 
                                            name="ano" 
                                            value={veiculo.ano}
                                            onChange={handleChange} 
                                            required 
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold">
                                            <i className="bi bi-cash-stack me-2"></i>Mensalidade (R$)
                                        </label>
                                        <input 
                                            type="number" 
                                            step="0.01" 
                                            className="form-control form-control-lg" 
                                            placeholder="Ex: 150.00" 
                                            name="mensalidade" 
                                            value={veiculo.mensalidade}
                                            onChange={handleChange} 
                                            required 
                                        />
                                    </div>
                                </div>
                                
                                <div className="mb-4">
                                    <label className="form-label fw-semibold">
                                        <i className="bi bi-person me-2"></i>Proprietário
                                    </label>
                                    <select 
                                        className="form-select form-select-lg" 
                                        name="fk_proprietario" 
                                        value={veiculo.fk_proprietario}
                                        onChange={handleChange} 
                                        required
                                    >
                                        <option value="">Selecione um proprietário</option>
                                        {proprietarios.map(prop => (
                                            <option key={prop.id_proprietario} value={prop.id_proprietario}>
                                                {prop.nome} - CPF: {prop.cpf}
                                            </option>
                                        ))}
                                    </select>
                                    {proprietarios.length === 0 && (
                                        <div className="alert alert-warning mt-2">
                                            <i className="bi bi-exclamation-triangle me-2"></i>
                                            Nenhum proprietário cadastrado. 
                                            <Link to="/addProprietario" className="alert-link"> Cadastre um proprietário primeiro!</Link>
                                        </div>
                                    )}
                                </div>
                                
                                <hr className="my-4" />
                                
                                <div className="d-flex gap-3 justify-content-end">
                                    <Link to="/veiculo" className="btn btn-light px-4">
                                        Cancelar
                                    </Link>
                                    <button 
                                        type="submit" 
                                        className="btn btn-primary px-4"
                                        disabled={loading || proprietarios.length === 0}
                                    >
                                        {loading ? (
                                            <>
                                                <span className="spinner-border spinner-border-sm me-2"></span>
                                                Salvando...
                                            </>
                                        ) : (
                                            <>
                                                <i className="bi bi-check-lg me-2"></i>Cadastrar
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddVeiculo;