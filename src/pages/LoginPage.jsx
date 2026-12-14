
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Auth.css';

function LoginPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const users = JSON.parse(localStorage.getItem('users')) || [];

    const user = users.find(
      (item) =>
        item.email === formData.email &&
        item.password === formData.password
    );

    if (!user) {
      setError('Invalid email or password!');
      return;
    }

    localStorage.setItem('currentUser', JSON.stringify({
      fullName: user.fullName,
      email: user.email
    }));
    window.dispatchEvent(new Event('authUpdated'));

    navigate('/');
  };

  return (
    <section className="auth-section">
      <div className="auth-container">

        <div className="auth-heading">
          <span>WELCOME BACK</span>
          <h2>Login</h2>
          <p>Sign in to continue your Glow Clinic experience.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>

          {error && <p className="auth-error">{error}</p>}

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="auth-button">
            Login
          </button>

          <p className="auth-switch">
            Don't have an account?
            <Link to="/register"> Create Account</Link>
          </p>

        </form>
      </div>
    </section>
  );
}

export default LoginPage;
