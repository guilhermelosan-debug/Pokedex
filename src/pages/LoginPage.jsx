import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [error,    setError]    = useState('');
  const [loading,  setLoading]  = useState(false);
  const { signIn, signInWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try   { await signIn(email, password); navigate('/'); }
    catch (err) { setError(err.message); }
    finally     { setLoading(false); }
  };

  const handleGoogle = async () => {
    try   { await signInWithGoogle(); navigate('/'); }
    catch (err) { setError(err.message); }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-title">Bem-vindo de volta!</h1>
        <p className="auth-subtitle">Entre para acessar sua Pokédex VGC.</p>

        {error && (
          <div style={{ background: '#FEE2E2', border: '1px solid #FECACA', color: '#DC2626', borderRadius: 'var(--r-md)', padding: 'var(--s3) var(--s4)', marginBottom: 'var(--s5)', fontSize: 'var(--text-sm)', fontWeight: 'var(--fw-medium)' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">E-mail</label>
            <input className="form-input" type="email" placeholder="seu@email.com" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <label className="form-label">Senha</label>
            <input className="form-input" type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 'var(--s2)' }} disabled={loading}>
            {loading ? 'Entrando…' : 'Entrar na Pokédex'}
          </button>
        </form>

        <div className="auth-divider">ou</div>

        <button className="btn-google" onClick={handleGoogle}>
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/layout/google.svg" width="18" height="18" alt="Google" />
          Continuar com Google
        </button>

        <div className="auth-footer">
          Não tem conta? <Link to="/register">Crie agora</Link>
        </div>
      </div>
    </div>
  );
}
