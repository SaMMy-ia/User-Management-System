import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import UserManagement from './UserManagement';
import SystemManagement from './SystemManagement';

const Home = () => {
  const [activeComponent, setActiveComponent] = useState(null);
  const [users, setUsers] = useState([]);
  const [systems, setSystems] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const response = await fetch('http://localhost:5000/users');
      if (response.ok) {
        const data = await response.json();
        setUsers(data);
      }
    };

    const fetchSystems = async () => {
      const response = await fetch('http://localhost:5000/systems');
      if (response.ok) {
        const data = await response.json();
        setSystems(data);
      }
    };

    fetchUsers();
    fetchSystems();
  }, []);

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-8">
          <div className="card p-4">
            <h1>
              {activeComponent
                ? activeComponent === 'users'
                  ? 'Gestão de Utilizadores'
                  : 'Gestão de Sistemas'
                : 'Bem-vindo à Página Inicial'}
            </h1>
            {activeComponent === 'users' ? (
              <UserManagement users={users} setUsers={setUsers} />
            ) : activeComponent === 'systems' ? (
              <SystemManagement systems={systems} setSystems={setSystems} />
            ) : (
              <div className="text-center">
                <h2 className="h4">Bem-vindo</h2>
              </div>
            )}
          </div>
        </div>
        <div className="col-4">
          <div className="card p-4">
            <nav className="nav flex-column">
              <button
                onClick={() => setActiveComponent('users')}
                className={`nav-link ${activeComponent === 'users' ? 'active' : ''}`}
              >
                Gestão de Utilizadores
              </button>
              <button
                onClick={() => setActiveComponent('systems')}
                className={`nav-link ${activeComponent === 'systems' ? 'active' : ''}`}
              >
                Gestão de Sistemas
              </button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;