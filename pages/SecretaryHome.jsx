  import React, { useContext, useState } from 'react';
  import Sidebar from '../components/Sidebar';
  import { AuthContext } from '../App';
  import { useNavigate } from 'react-router-dom';
  import './SecretaryHome.css';

  export default function SecretaryHome() {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [menu, setMenu] = useState('');

    // Handles card click navigation
    const handleCardClick = (route) => {
      navigate(route);
    };

    return (
      <div className="app-root">
        <Sidebar user={user} menu={menu} setMenu={setMenu} logout={logout} />

        <div className="main-panel">
          <div className="main-card">
            <h1>Secretary Interface</h1>

            {/* Category Cards */}
            <div className="category-grid">

              {/* Resolutions & Legal Documents */}
              <div
                className="category-card"
                onClick={() => handleCardClick('/secretary/resolutions')}
              >
                <p className="category-label">Documents</p>
                <h2 className="category-title">Resolutions & Legal Documents</h2>
                <p className="category-link">Encode/Manage Documents →</p>
              </div>

              {/* Communications Monitoring */}
              <div
                className="category-card"
                onClick={() => handleCardClick('/secretary/communications')}
              >
                <p className="category-label">Communications</p>
                <h2 className="category-title">Communications Monitoring</h2>
                <p className="category-link">Encode/Manage Communications →</p>
              </div>

              {/* Financial Monitoring */}
              <div
                className="category-card"
                onClick={() => handleCardClick('/secretary/financial')}
              >
                <p className="category-label">Finance</p>
                <h2 className="category-title">Financial Monitoring</h2>
                <p className="category-link">Encode/Manage Finances →</p>
              </div>

              {/* KP / LUPON MONITORING */}
              <div
                className="category-card"
                onClick={() => handleCardClick('/secretary/kp')}
              >
                <p className="category-label">KP / Lupon</p>
                <h2 className="category-title">KP or LUPON MONITORING</h2>
                <p className="category-link">Encode/Manage Cases →</p>
              </div>

            </div>
          </div>
        </div>
      </div>
    );
  }
