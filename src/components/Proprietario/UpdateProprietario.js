// src/components/Proprietario/UpdateProprietario.js
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate, useParams } from "react-router-dom";

const UpdateProprietario = () => {
    const { id } = useParams();
    const [proprietario, setProprietario] = useState({ nome: "", cpf: "" });
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProprietario = async () => {
            try {
                const res = await axios.get(`http://localhost:8081/proprietario/${id}`);
                setProprietario(res.data);
                setFetching(false);
            } catch (err) {
                console.log(err);
                alert("Erro ao carregar proprietário");
                navigate("/proprietario");
            }
        };
        fetchProprietario();
    }, [id, navigate]);

    const handleChange = (e) => {
        setProprietario((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!proprietario.nome || !proprietario.cpf) {
            alert("Preencha todos os campos!");
            return;
        }
        
        setLoading(true);
        try {
            await axios.put(`http://localhost:8081/proprietario/${id}`, proprietario);
            alert("Proprietário atualizado com sucesso!");
            navigate("/proprietario");
        } catch (err) {
            console.log(err);
            alert("Erro ao atualizar proprietário");
        } finally {
            setLoading(false);
        }
    };

    if (fetching) {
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
            {/* Cabeçalho */}
            <div className="d-flex align-items-center gap-3 mb-4">
                <Link to="/proprietario" className="btn btn-outline-secondary">
                    <i className="bi bi-arrow-left"></i>
                </Link>
                <div>
                    <h1 className="h3 mb-0 text-gray-800">Editar Proprietário</h1>
                    <p className="text-muted mt-1">Altere as informações do cadastro #{id}</p>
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
                                        <i className="bi bi-person me-2"></i>Nome Completo
                                    </label>
                                    <input 
                                        type="text" 
                                        className="form-control form-control-lg" 
                                        name="nome" 
                                        value={proprietario.nome || ""} 
                                        onChange={handleChange} 
                                        required 
                                    />
                                </div>
                                
                                <div className="mb-4">
                                    <label className="form-label fw-semibold">
                                        <i className="bi bi-credit-card me-2"></i>CPF
                                    </label>
                                    <input 
                                        type="text" 
                                        className="form-control form-control-lg" 
                                        name="cpf" 
                                        value={proprietario.cpf || ""} 
                                        onChange={handleChange} 
                                        required 
                                        maxLength="11"
                                    />
                                </div>
                                
                                <hr className="my-4" />
                                
                                <div className="d-flex gap-3 justify-content-end">
                                    <Link to="/proprietario" className="btn btn-light px-4">
                                        Cancelar
                                    </Link>
                                    <button 
                                        type="submit" 
                                        className="btn btn-primary px-4"
                                        disabled={loading}
                                    >
                                        {loading ? (
                                            <>
                                                <span className="spinner-border spinner-border-sm me-2"></span>
                                                Salvando...
                                            </>
                                        ) : (
                                            <>
                                                <i className="bi bi-check-lg me-2"></i>Salvar Alterações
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

export default UpdateProprietario;