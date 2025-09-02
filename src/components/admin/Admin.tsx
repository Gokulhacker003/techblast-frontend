import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import './Admin.css';

const Admin: React.FC = () => {
  const { dispatch } = useApp();
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({ username: '', password: '' });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:9090/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginData),
      });
      const text = await res.text();
      if (text === 'Login successful') {
        dispatch({ type: 'SET_USER', payload: { id: '1', username: loginData.username } });
        navigate('/dashboard');
      } else {
        alert(text);
      }
    } catch {
      alert('Server error');
    }
  };

  return (
    <div className="admin-login-container">
      <div className="login-card">
        <h2>Admin Login</h2>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Username:</label>
            <input
              type="text"
              value={loginData.username}
              onChange={(e) => setLoginData(prev => ({ ...prev, username: e.target.value }))}
              required
            />
          </div>
          <div className="form-group">
            <label>Password:</label>
            <input
              type="password"
              value={loginData.password}
              onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
              required
            />
          </div>
          <button type="submit" className="login-btn">Login</button>
        </form>
  {/* <p className="login-hint">Hint: username: admin, password: techblast2025</p> */}
      </div>
    </div>
  );
};

export default Admin;
