import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const SystemManagement = () => {
  const [systems, setSystems] = useState([]);
  const [newSystem, setNewSystem] = useState({ name: '', url: '', status: 'ativo' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchSystems();
  }, []);

  const fetchSystems = async () => {
    try {
      const response = await fetch('http://localhost:5000/systems', { method: 'GET' });
      if (response.ok) {
        const data = await response.json();
        setSystems(data);
      } else {
        console.error('Erro ao buscar sistemas');
      }
    } catch (error) {
      console.error('Erro ao buscar sistemas:', error);
    }
  };

  const handleAddSystem = async () => {
    if (!newSystem.name || !newSystem.url) {
      setMessage('Preencha todos os campos!');
      return;
    }
  
    try {
      const response = await fetch('http://localhost:5000/systems', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newSystem.name,
          url: newSystem.url,
          descricao: newSystem.descricao 
        }),
      });
  
      if (response.ok) {
        setNewSystem({ name: '', url: '', status:  'ativo', descricao: '' }); // Use 'ativo' ou 'nativo'
        setMessage('Sistema adicionado com sucesso!');
        fetchSystems();
      } else {
        setMessage('Erro ao adicionar sistema');
      }
    } catch (error) {
      console.error('Erro ao adicionar sistema:', error);
      setMessage('Erro ao adicionar sistema');
    }
  };

  const handleDeleteSystem = async (systemId) => {
    try {
      const response = await fetch(`http://localhost:5000/systems/${systemId}`, { method: 'DELETE' });
      if (response.ok) {
        fetchSystems();
      } else {
        console.error('Erro ao excluir sistema');
      }
    } catch (error) {
      console.error('Erro ao excluir sistema:', error);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Gestão de Sistemas</h2>

      <div className="mb-4 p-3 border rounded bg-light">
        <div className="row g-3">
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Nome do Sistema"
              value={newSystem.name}
              onChange={(e) => setNewSystem({ ...newSystem, name: e.target.value })}
            />
          </div>
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="URL do Sistema"
              value={newSystem.url}
              onChange={(e) => setNewSystem({ ...newSystem, url: e.target.value })}
            />
          </div>
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Descricao"
              value={newSystem.descricao}
              onChange={(e) => setNewSystem({ ...newSystem, descricao: e.target.value })}
            />
          </div>
          <div className="col-md-2">
            <select
              className="form-select"
              value={newSystem.status}
              onChange={(e) => setNewSystem({ ...newSystem, status: e.target.value })}
            >
              <option value="ativo">Ativo</option>
              <option value="inativo">Inativo</option>
            </select>
          </div>
          <div className="col-md-2">
            <button className="btn btn-success w-1000" onClick={handleAddSystem}>
              Adicionar
            </button>
          </div>
        </div>
      </div>

      {message && (
        <div className={`alert ${message.includes('sucesso') ? 'alert-success' : 'alert-danger'}`}>
          {message}
        </div>
      )}

      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>URL</th>
              <th>Status</th>
              <th>Descricao</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {systems.map((system) => (
              <tr key={system.id}>
                <td>{system.id}</td>
                <td>{system.name}</td>
                <td>
                  <a href={system.url} target="_blank" rel="noopener noreferrer">
                    {system.url}
                  </a>
                </td>
                <td>{system.status}</td>
                <td>{system.descricao}</td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDeleteSystem(system.id)}
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SystemManagement;