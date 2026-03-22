import React, { useState } from 'react';
import NavBar from '../components/NavBar';
import { generateReply } from '../services/api';
import { Copy, Download, RefreshCw, Send, Play, Edit2, Check, Zap, Mic } from 'lucide-react';

export default function Dashboard() {
  const [originalEmail, setOriginalEmail] = useState('');
  const [tone, setTone] = useState('Professional');
  const [length, setLength] = useState('Medium');
  const [subject, setSubject] = useState('');
  const [language, setLanguage] = useState('English');
  const [reply, setReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editableReply, setEditableReply] = useState('');

  const handleGenerate = async (e) => {
    if (e) e.preventDefault();
    if (!originalEmail.trim()) {
      setError('Please paste the email content first.');
      return;
    }
    setLoading(true);
    setError('');
    setIsEditing(false);
    try {
      const data = await generateReply({ originalEmail, tone, length, subject, language });
      setReply(data.reply);
      setEditableReply(data.reply);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate reply');
    }
    setLoading(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(editableReply);
    alert('Copied to clipboard!');
  };

  const handleDownload = () => {
    const blob = new Blob([editableReply], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'AI_Reply.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSpeak = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(editableReply);
      window.speechSynthesis.speak(utterance);
    } else {
      alert('Text-to-speech not supported in this browser.');
    }
  };

  const handleListen = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support Speech Recognition.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';
    
    recognition.onstart = () => alert("Listening... Speak now");
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setOriginalEmail(prev => prev ? prev + ' ' + transcript : transcript);
    };

    recognition.start();
  };

  return (
    <div className="container">
      <NavBar />
      
      <div className="dashboard-grid">
        {/* Left Column - Input */}
        <div className="glass-card">
          <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Edit2 size={20} color="var(--accent)" /> Draft Details
          </h3>
          
          <form onSubmit={handleGenerate}>
            <div className="controls-row">
              <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                <label>Tone</label>
                <select className="input-field" value={tone} onChange={(e) => setTone(e.target.value)}>
                  <option>Professional</option>
                  <option>Formal</option>
                  <option>Casual</option>
                  <option>Friendly</option>
                  <option>Apology</option>
                  <option>Request</option>
                  <option>Follow-up</option>
                </select>
              </div>
              <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                <label>Length</label>
                <select className="input-field" value={length} onChange={(e) => setLength(e.target.value)}>
                  <option>Short</option>
                  <option>Medium</option>
                  <option>Long</option>
                </select>
              </div>
            </div>

            <div className="controls-row">
              <div className="form-group" style={{ flex: 1 }}>
                <label>Subject Context / Topic</label>
                <input type="text" className="input-field" placeholder="Brief subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label>Language</label>
                <select className="input-field" value={language} onChange={(e) => setLanguage(e.target.value)}>
                  <option>English</option>
                  <option>Spanish</option>
                  <option>French</option>
                  <option>German</option>
                  <option>Hindi</option>
                  <option>Japanese</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label>Received Email Content</label>
                <button type="button" onClick={handleListen} className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem', marginBottom: '0.5rem' }} title="Speak to input">
                  <Mic size={14} /> Voice Input
                </button>
              </div>
              <textarea 
                className="input-field" 
                rows="8" 
                placeholder="Paste the email you received here..."
                value={originalEmail}
                onChange={(e) => setOriginalEmail(e.target.value)}
                style={{ resize: 'vertical' }}
              />
              <div style={{ textAlign: 'right', fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                {originalEmail.length} chars
              </div>
            </div>

            {error && <p style={{ color: 'var(--danger)', marginBottom: '1rem', background: 'rgba(239, 68, 68, 0.1)', padding: '0.5rem', borderRadius: '4px' }}>{error}</p>}
            
            <button type="submit" className="btn" style={{ width: '100%' }} disabled={loading}>
              {loading ? <span className="spinner"></span> : <><Zap size={20} /> Generate AI Reply</>}
            </button>
          </form>
        </div>

        {/* Right Column - Output */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Send size={20} color="var(--accent)" /> Generated Reply
          </h3>
          
          {!reply && !loading ? (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', flexDirection: 'column', gap: '1rem', opacity: 0.6, minHeight: '300px' }}>
              <Zap size={48} />
              <p>Your generated reply will appear here</p>
            </div>
          ) : (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <div className="form-group" style={{ flex: 1, display: 'flex', flexDirection: 'column', marginBottom: 0 }}>
                {isEditing ? (
                  <textarea 
                    className="input-field"
                    style={{ flex: 1, minHeight: '300px', resize: 'vertical' }}
                    value={editableReply}
                    onChange={(e) => setEditableReply(e.target.value)}
                  />
                ) : (
                  <div className="input-field" style={{ flex: 1, whiteSpace: 'pre-wrap', minHeight: '300px', overflowY: 'auto' }}>
                    {loading ? <div style={{display: 'flex', justifyContent: 'center', height: '100%', alignItems: 'center'}}><span className="spinner"></span></div> : editableReply}
                  </div>
                )}
              </div>
              
              {reply && !loading && (
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
                  <button onClick={handleCopy} className="btn btn-outline" title="Copy to clipboard">
                    <Copy size={16} /> Copy
                  </button>
                  <button onClick={handleDownload} className="btn btn-outline" title="Download text">
                    <Download size={16} /> Download
                  </button>
                  <button onClick={handleSpeak} className="btn btn-outline" title="Read aloud">
                    <Play size={16} /> Read
                  </button>
                  {isEditing ? (
                    <button onClick={() => setIsEditing(false)} className="btn btn-outline" style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}>
                      <Check size={16} /> Save
                    </button>
                  ) : (
                    <button onClick={() => setIsEditing(true)} className="btn btn-outline">
                      <Edit2 size={16} /> Edit
                    </button>
                  )}
                  <button onClick={() => handleGenerate()} className="btn btn-outline" style={{ marginLeft: 'auto' }}>
                    <RefreshCw size={16} /> Regenerate
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
