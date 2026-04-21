import { useNavigate } from 'react-router-dom';
import { REGIONS } from '../utils/regionData';

export default function RegionsPage() {
  const navigate = useNavigate();

  return (
    <div className="regions-page">
      <h1 className="section-title" style={{ marginTop: '20px', fontSize: '28px' }}>Regiões</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>Explore os Pokémon de cada geração.</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
        {REGIONS.map(region => (
          <div 
            key={region.id} 
            className="region-card" 
            style={{ 
              background: region.gradient, 
              height: '160px', 
              borderRadius: 'var(--radius-lg)', 
              padding: '24px', 
              color: 'white', 
              cursor: 'pointer',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}
            onClick={() => navigate(`/regions/${region.id}`)}
          >
            <span style={{ fontSize: '14px', fontWeight: '700', opacity: 0.8 }}>{region.generation}</span>
            <h2 style={{ fontSize: '32px', fontWeight: '900', fontFamily: 'var(--font-display)' }}>{region.name}</h2>
            
            <div style={{ position: 'absolute', right: '-20px', bottom: '-20px', opacity: 0.3, transform: 'rotate(-20deg)' }}>
              <svg viewBox="0 0 24 24" width="120" height="120" fill="white">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="3" />
                <path d="M2.2 12h7M14.8 12h7" />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
