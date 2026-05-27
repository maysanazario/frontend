// src/App.js
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Proprietário
import ListProprietario from './components/Proprietario/ListProprietario';
import AddProprietario from './components/Proprietario/AddProprietario';
import ReadProprietario from './components/Proprietario/ReadProprietario';
import UpdateProprietario from './components/Proprietario/UpdateProprietario';

// Veículo
import ListVeiculo from './components/Veiculo/ListVeiculo';
import AddVeiculo from './components/Veiculo/AddVeiculo';
import ReadVeiculo from './components/Veiculo/ReadVeiculo';
import UpdateVeiculo from './components/Veiculo/UpdateVeiculo';

function App() {
    return (
        <div className="App">
            {/* Barra de Navegação */}
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
                <div className="container">
                    <a className="navbar-brand fs-3" href="/">
                        🅿️ Estacionamento Manager
                    </a>
                    <div className="collapse navbar-collapse">
                        <ul className="navbar-nav ms-auto">
                            <li className="nav-item">
                                <a className="nav-link fs-5" href="/proprietario">👥 Proprietários</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link fs-5" href="/veiculo">🚗 Veículos</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
            
            <div className="container mt-4">
                <BrowserRouter>
                    <Routes>
                        {/* Rotas Proprietário */}
                        <Route path="/proprietario" element={<ListProprietario />} />
                        <Route path="/addProprietario" element={<AddProprietario />} />
                        <Route path="/readProprietario/:id" element={<ReadProprietario />} />
                        <Route path="/updateProprietario/:id" element={<UpdateProprietario />} />
                        
                        {/* Rotas Veículo */}
                        <Route path="/veiculo" element={<ListVeiculo />} />
                        <Route path="/addVeiculo" element={<AddVeiculo />} />
                        <Route path="/readVeiculo/:id" element={<ReadVeiculo />} />
                        <Route path="/updateVeiculo/:id" element={<UpdateVeiculo />} />
                        
                        {/* Rota padrão */}
                        <Route path="/" element={<ListProprietario />} />
                    </Routes>
                </BrowserRouter>
            </div>
        </div>
    );
}

export default App;