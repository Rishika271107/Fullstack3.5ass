import { useState } from 'react';
import './pages.css';

export default function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login attempt:', formData);
    alert('Login functionality will be implemented in the backend integration phase.');
  };

  return (
    <div className="page-container">
      <div className="form-wrapper">
        <h1>Login to BlogHub</h1>
        <p className="form-subtitle">Sign in to access your dashboard and manage your blogs.</p>
        
        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary">Sign In</button>
        </form>

        <p className="form-footer">
          Don't have an account? <a href="/register">Create one here</a>
        </p>
        <p className="demo-note">📌 Note: This is a placeholder form. Authentication will be implemented later.</p>
      </div>
    </div>
  );
}
