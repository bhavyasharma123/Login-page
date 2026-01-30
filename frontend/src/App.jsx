import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [view, setView] = useState('login'); 
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });

  useEffect(() => {
    if (view === 'admin') {
      fetch('http://localhost:5000/admin/users')
        .then(res => res.json())
        .then(data => setUsers(data))
        .catch(err => console.error("Fetch error:", err));
    }
  }, [view]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    

    if (view === 'login' && formData.email === 'admin@company.com' && formData.password === 'admin123') {
      setView('admin');
      return;
    }

    const endpoint = view === 'login' ? '/login' : '/save-user';
    try {
      const response = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.text();
      alert(data);
    } catch (err) {
      alert("Server error!");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        
        {view === 'admin' ? (
        
          <>
            <h2>Employee Portal: User List</h2>
            <table border="1" style={{ width: '100%', marginTop: '10px', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{backgroundColor: '#1877f2', color: 'white'}}>
                  <th>ID</th><th>Username</th><th>Email</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.id}>
                    <td>{user.id}</td><td>{user.username}</td><td>{user.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button onClick={() => setView('login')} className="auth-btn" style={{marginTop: '20px', background: '#666'}}>Logout</button>
          </>
        ) : (
          
          <>
            <h2>{view === 'login' ? 'Login' : 'Create Account'}</h2>
            <form onSubmit={handleSubmit}>
              {view === 'signup' && (
                <div className="input-group">
                  <label>Username</label>
                  <input name="username" type="text" onChange={handleInputChange} required />
                </div>
              )}
              <div className="input-group">
                <label>Email</label>
                <input name="email" type="email" onChange={handleInputChange} required />
              </div>
              <div className="input-group">
                <label>Password</label>
                <input name="password" type="password" onChange={handleInputChange} required />
              </div>
              <button type="submit" className="auth-btn">
                {view === 'login' ? 'Login' : 'Register'}
              </button>
            </form>

            <p className="toggle-text">
              {view === 'login' ? "New employee?" : "Already have an account?"} 
              <button onClick={() => setView(view === 'login' ? 'signup' : 'login')} className="toggle-btn">
                {view === 'login' ? 'Sign up here' : 'Login here'}
              </button>
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default App;