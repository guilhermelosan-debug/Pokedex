import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const [name,     setName]     = useState('');
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [error,    setError]    = useState('');
  const [loading,  setLoading]  = useState(false);
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try   { await signUp(email, password, name); navigate('/'); }
    catch (err) { setError(err.message); }
    finally     { setLoading(false); }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-title">Crie sua conta</h1>
        <p className="auth-subtitle">Comece a montar seu guia competitivo!</p>

        {error && (
          <div style={{ background: '#FEE2E2', border: '1px solid #FECACA', color: '#DC2626', borderRadius: 'var(--r-md)', padding: 'var(--s3) var(--s4)', marginBottom: 'var(--s5)', fontSize: 'var(--text-sm)', fontWeight: 'var(--fw-medium)' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Seu nome</label>
            <input className="form-input" type="text" placeholder="Treinador Pokémon" value={name} onChange={e => setName(e.target.value)} required />
          </div>
          <div className="form-group">
            <label className="form-label">E-mail</label>
            <input className="form-input" type="email" placeholder="seu@email.com" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <label className="form-label">Senha</label>
            <input className="form-input" type="password" placeholder="Mínimo 6 caracteres" value={password} onChange={e => setPassword(e.target.value)} required minLength="6" />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 'var(--s2)' }} disabled={loading}>
            {loading ? 'Criando…' : 'Criar Conta'}
          </button>
        </form>

        <div className="auth-footer">
          Já tem conta? <Link to="/login">Fazer login</Link>
        </div>
      </div>
    </div>
  );
}
