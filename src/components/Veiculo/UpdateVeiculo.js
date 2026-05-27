// src/components/Veiculo/UpdateVeiculo.js
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate, useParams } from "react-router-dom";

const UpdateVeiculo = () => {
    const { id } = useParams();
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
        const fetchData = async () => {
            try {
                // Buscar dados do veículo
                const veiculoRes = await axios.get(`http://localhost:8081/veiculo/${id}`);
                setVeiculo(veiculoRes.data);
                
                // Buscar lista de proprietários
                const propRes = await axios.get("http://localhost:8081/proprietario");
                setProprietarios(propRes.data);
            } catch (err) {
                console.log(err);
                alert("Erro ao carregar dados");
                navigate("/veiculo");
            }
        };
        fetchData();
    }, [id, navigate]);

    const handleChange = (e) => {
        setVeiculo((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!veiculo.placa || !veiculo.ano || !veiculo.mensalidade || !veiculo.fk_proprietario) {
            alert("Por favor, preencha todos os campos!");
            return;
        }
        
        setLoading(true);
        try {
            await axios.put(`http://localhost:8081/veiculo/${id}`, veiculo);
            alert("Veículo atualizado com sucesso!");
            navigate("/veiculo");
        } catch (err) {
            console.log(err);
            alert("Erro ao atualizar veículo");
        } finally {
            setLoading(false);
        }
    };

    if (!veiculo.id_veiculo && veiculo.placa === "") {
        return (
            <div className="container text-center mt-5">
                <div className="spinner-border text-primary" style={{ width: "3rem", height: "3rem" }}></div>
                <h3 className="mt-3">Carregando dados...</h3>
            </div>
        );
    }

    return (
        <div className="container mt-4">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="card shadow-lg border-0 rounded-4">
                        <div className="card-header bg-gradient text-white text-center rounded-top-4" 
                             style={{ background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)" }}>
                            <h2 className="m-0">
                                ✏️ Editar Veículo
                            </h2>
                            <p className="m-0 opacity-75">Altere as informações do veículo #{id}</p>
                        </div>
                        <div className="card-body p-4">
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label fw-bold">Placa</label>
                                    <input 
                                        type="text" 
                                        className="form-control form-control-lg" 
                                        placeholder="Ex: ABC-1234" 
                                        name="placa" 
                                        value={veiculo.placa || ""}
                                        onChange={handleChange} 
                                        required 
                                    />
                                </div>
                                
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label fw-bold">Ano</label>
                                        <input 
                                            type="number" 
                                            className="form-control form-control-lg" 
                                            placeholder="Ex: 2020" 
                                            name="ano" 
                                            value={veiculo.ano || ""}
                                            onChange={handleChange} 
                                            required 
                                        />
                                    </div>
                                    
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label fw-bold">Mensalidade (R$)</label>
                                        <input 
                                            type="number" 
                                            step="0.01" 
                                            className="form-control form-control-lg" 
                                            placeholder="Ex: 150.00" 
                                            name="mensalidade" 
                                            value={veiculo.mensalidade || ""}
                                            onChange={handleChange} 
                                            required 
                                        />
                                    </div>
                                </div>
                                
                                <div className="mb-4">
                                    <label className="form-label fw-bold">Proprietário</label>
                                    <select 
                                        className="form-select form-select-lg" 
                                        name="fk_proprietario" 
                                        value={veiculo.fk_proprietario || ""}
                                        onChange={handleChange} 
                                        required
                                    >
                                        <option value="">Selecione um proprietário</option>
                                        {proprietarios.map((prop) => (
                                            <option key={prop.id_proprietario} value={prop.id_proprietario}>
                                                {prop.nome} - CPF: {prop.cpf}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                
                                <div className="d-grid gap-2 d-md-flex justify-content-md-center">
                                    <button 
                                        type="submit" 
                                        className="btn btn-warning btn-lg px-5"
                                        disabled={loading}
                                    >
                                        {loading ? (
                                            <>
                                                <span className="spinner-border spinner-border-sm me-2"></span>
                                                Salvando...
                                            </>
                                        ) : (
                                            "💾 Salvar Alterações"
                                        )}
                                    </button>
                                    <Link to="/veiculo" className="btn btn-secondary btn-lg px-5">
                                        ↩️ Cancelar
                                    </Link>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UpdateVeiculo;