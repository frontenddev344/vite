// Header Component
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Header.css';

export const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="admin-header">
      <div className="header-left">
        <div className="header-logo">
          <span>⚡</span>
          <span className="logo-text">Admin Portal</span>
        </div>
      </div>
      <div className="header-right">
        <div className="header-user">
          <div className="user-info">
            <span className="user-name">{user?.name}</span>
            <span className="user-email">{user?.email}</span>
          </div>
          <div className="user-avatar">
            {user?.name.charAt(0).toUpperCase()}
          </div>
        </div>
        <button className="header-logout" onClick={handleLogout} title="Logout">
          <span>🚪</span>
        </button>
      </div>
    </header>
  );
};

