import React, { useEffect, useState } from 'react';
import NavBar from '../components/NavBar';
import { getHistory, deleteHistoryItem } from '../services/api';
import { Trash2, Clock, Mail, Zap } from 'lucide-react';

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const data = await getHistory();
      setHistory(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch history');
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      try {
        await deleteHistoryItem(id);
        setHistory(history.filter(item => item._id !== id));
      } catch (err) {
        alert('Failed to delete item');
      }
    }
  };

  return (
    <div className="container">
      <NavBar />
      <div className="glass-card">
        <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Clock size={24} color="var(--accent)" /> Reply History
        </h2>
        
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', margin: '3rem 0' }}>
            <span className="spinner"></span>
          </div>
        ) : error ? (
          <p style={{ color: 'var(--danger)' }}>{error}</p>
        ) : history.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)', textAlign: 'center', margin: '3rem 0' }}>
            No history found. Go to the dashboard to generate your first reply!
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {history.map((record) => (
              <div key={record._id} style={{ 
                border: '1px solid var(--glass-border)', 
                background: 'rgba(255, 255, 255, 0.2)',
                borderRadius: '8px', 
                padding: '1.5rem' 
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '0.875rem', fontWeight: '500', background: 'var(--accent)', color: 'white', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>{record.tone}</span>
                    <span style={{ fontSize: '0.875rem', fontWeight: '500', background: 'var(--text-secondary)', color: 'white', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>{record.length}</span>
                    <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                      {new Date(record.createdAt).toLocaleDateString()} at {new Date(record.createdAt).toLocaleTimeString()}
                    </span>
                  </div>
                  <button onClick={() => handleDelete(record._id)} className="btn btn-danger" style={{ padding: '0.5rem', borderRadius: '50%', border: 'none', cursor: 'pointer', color: 'white' }} title="Delete Record">
                    <Trash2 size={16} />
                  </button>
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <h4 style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Mail size={16} /> Original Email
                    </h4>
                    <div style={{ 
                      fontSize: '0.875rem', 
                      background: 'rgba(0,0,0,0.02)', 
                      padding: '1rem', 
                      borderRadius: '8px',
                      whiteSpace: 'pre-wrap',
                      maxHeight: '200px',
                      overflowY: 'auto',
                      flex: 1
                    }}>
                      {record.originalEmail}
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <h4 style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Zap size={16} /> AI Reply
                    </h4>
                    <div style={{ 
                      fontSize: '0.875rem', 
                      background: 'rgba(59, 130, 246, 0.05)', 
                      padding: '1rem', 
                      borderRadius: '8px',
                      borderLeft: '3px solid var(--accent)',
                      whiteSpace: 'pre-wrap',
                      maxHeight: '200px',
                      overflowY: 'auto',
                      flex: 1
                    }}>
                      {record.generatedReply}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
