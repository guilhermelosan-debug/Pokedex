import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoritesContext';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const { favorites } = useFavorites();

  return (
    <div className="profile-page" style={{ padding: '40px 0' }}>
      <div className="auth-card" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
        <div style={{ 
          width: '100px', 
          height: '100px', 
          borderRadius: '50%', 
          background: 'var(--primary)', 
          margin: '0 auto 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '40px',
          color: 'white',
          fontWeight: '900'
        }}>
          {user?.displayName?.[0] || user?.email?.[0]?.toUpperCase()}
        </div>
        
        <h1 className="section-title" style={{ fontSize: '28px', marginBottom: '4px' }}>{user?.displayName || 'Treinador'}</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>{user?.email}</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '40px' }}>
          <div style={{ background: '#f1f5f9', padding: '20px', borderRadius: 'var(--radius-md)' }}>
            <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Favoritados</span>
            <div style={{ fontSize: '24px', fontWeight: '900' }}>{favorites.length}</div>
          </div>
          <div style={{ background: '#f1f5f9', padding: '20px', borderRadius: 'var(--radius-md)' }}>
            <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Treinador de</span>
            <div style={{ fontSize: '24px', fontWeight: '900' }}>Kanto</div>
          </div>
        </div>

        <button className="btn-primary" onClick={logout} style={{ background: '#ef4444' }}>
          Sair da Conta
        </button>
      </div>
    </div>
  );
}
