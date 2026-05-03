import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { ShieldAlert } from 'lucide-react';

const AdminLoginPage = () => {
  const navigate = useNavigate();
  const { t } = useAppContext();
  const [isLogin, setIsLogin] = useState(true);
  const [credentials, setCredentials] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
    setError(''); // Clear error on typing
  };

  const handleAuth = (e) => {
    e.preventDefault();
    
    // Accept any non-empty credentials for the mock
    if (isLogin) {
      if (credentials.username.trim() !== '' && credentials.password.trim() !== '') {
        navigate('/admin-dashboard');
      } else {
        setError('Please enter a username and password.');
      }
    } else {
      // Mock Sign up
      if (credentials.username.trim() && credentials.email.trim() && credentials.password.trim()) {
        navigate('/admin-dashboard');
      } else {
        setError('Please fill in all fields to sign up.');
      }
    }
  };

  const handleGoogleAuth = () => {
    // Mock Google Auth
    navigate('/admin-dashboard');
  };

  return (
    <div className="container flex flex-col items-center justify-center min-h-screen">
      <div className="card animate-slide-up" style={{ width: '100%', maxWidth: '420px', padding: '2.5rem 2rem', borderTop: '5px solid var(--color-primary-dark)' }}>
        
        <div className="text-center mb-4">
          <div style={{ display: 'inline-flex', padding: '1rem', backgroundColor: 'var(--color-primary-light)', borderRadius: '50%', marginBottom: '1rem' }}>
            <ShieldAlert size={36} style={{ color: 'var(--color-primary-dark)' }} />
          </div>
          <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>{isLogin ? t('loginTitle') : t('signupTitle')}</h2>
          <p className="text-text-light" style={{ fontSize: '0.95rem' }}>{t('authDesc')}</p>
        </div>

        {error && (
          <div className="animate-fade-in" style={{ backgroundColor: '#FED7D7', color: '#9B2C2C', padding: '0.75rem 1rem', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.875rem', borderLeft: '4px solid #C53030' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleAuth}>
          <div className="form-group">
            <label className="form-label" style={{ fontSize: '0.9rem' }}>{t('username')}</label>
            <input 
              type="text" 
              className="form-control" 
              name="username" 
              value={credentials.username}
              onChange={handleChange} 
              required 
              style={{ backgroundColor: '#F8FAFC' }}
            />
          </div>
          
          {!isLogin && (
            <div className="form-group animate-fade-in">
              <label className="form-label" style={{ fontSize: '0.9rem' }}>{t('email')}</label>
              <input 
                type="email" 
                className="form-control" 
                name="email" 
                value={credentials.email}
                onChange={handleChange} 
                required 
                style={{ backgroundColor: '#F8FAFC' }}
              />
            </div>
          )}

          <div className="form-group" style={{ marginBottom: '1.75rem' }}>
            <label className="form-label" style={{ fontSize: '0.9rem' }}>{t('password')}</label>
            <input 
              type="password" 
              className="form-control" 
              name="password" 
              value={credentials.password}
              onChange={handleChange} 
              required 
              style={{ backgroundColor: '#F8FAFC' }}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.875rem', marginBottom: '1.5rem', borderRadius: '8px' }}>
            {isLogin ? t('loginBtn') : t('signupBtn')}
          </button>
        </form>

        <div style={{ position: 'relative', textAlign: 'center', marginBottom: '1.5rem' }}>
          <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0' }} />
          <span style={{ 
            position: 'absolute', 
            top: '50%', 
            left: '50%', 
            transform: 'translate(-50%, -50%)', 
            backgroundColor: 'var(--color-surface)', 
            padding: '0 0.75rem', 
            color: 'var(--color-text-light)',
            fontSize: '0.85rem',
            fontWeight: '500'
          }}>OR</span>
        </div>

        <button 
          type="button" 
          className="btn btn-outline flex items-center justify-center gap-3" 
          style={{ width: '100%', marginBottom: '1.5rem', borderRadius: '8px', padding: '0.875rem' }}
          onClick={handleGoogleAuth}
        >
          <svg width="20" height="20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
            <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/>
            <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/>
            <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/>
            <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/>
          </svg>
          <span style={{ fontWeight: '500' }}>{t('continueGoogle')}</span>
        </button>

        <div className="text-center" style={{ fontSize: '0.9rem', marginBottom: '1.5rem' }}>
          <span style={{ color: 'var(--color-text-light)' }}>
            {isLogin ? t('noAccount') : t('haveAccount')}
          </span>{' '}
          <button 
            type="button"
            style={{ padding: '0', border: 'none', color: 'var(--color-primary-dark)', fontWeight: '600', background: 'transparent', cursor: 'pointer' }} 
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? t('signupBtn') : t('loginBtn')}
          </button>
        </div>

        <div className="text-center">
          <button 
            type="button"
            className="btn btn-outline" 
            style={{ fontSize: '0.85rem', padding: '0.5rem 1rem', borderRadius: '50px' }} 
            onClick={() => navigate('/')}
          >
            {t('backToHome')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;
