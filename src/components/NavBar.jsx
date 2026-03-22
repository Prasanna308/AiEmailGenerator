import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, History, Zap } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

export default function NavBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="nav">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', fontSize: '1.25rem' }}>
        <Zap color="var(--accent)" />
        AI Email Replier
      </div>
      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/history" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <History size={18} /> History
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginLeft: '1rem', borderLeft: '1px solid var(--glass-border)', paddingLeft: '1rem' }}>
          <ThemeToggle />
          <span style={{ color: 'var(--text-secondary)' }}>{user?.name}</span>
          <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
