import { NavLink } from 'react-router-dom';
import { useTeam } from '../../context/TeamContext';

export default function BottomNav() {
  const { team } = useTeam();

  const navItem = ({ isActive }) => `nav-item${isActive ? ' active' : ''}`;

  return (
    <nav className="bottom-nav">

      {/* Pokédex */}
      <NavLink to="/" end className={navItem}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="3" />
          <path d="M2.2 12h7M14.8 12h7" />
        </svg>
        <span>Pokédex</span>
      </NavLink>

      {/* Regiões */}
      <NavLink to="/regions" className={navItem}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
        <span>Regiões</span>
      </NavLink>

      {/* TIME — destaque com badge de contagem */}
      <NavLink to="/team" className={navItem} style={{ position: 'relative' }}>
        {({ isActive }) => (
          <>
            <div style={{ position: 'relative' }}>
              <svg viewBox="0 0 24 24" width="26" height="26"
                fill={isActive ? 'currentColor' : 'none'}
                stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
              {team.length > 0 && (
                <span style={{
                  position: 'absolute', top: -6, right: -8,
                  background: 'var(--color-brand)', color: 'white',
                  fontSize: 10, fontWeight: 900, borderRadius: '50%',
                  width: 16, height: 16, display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  lineHeight: 1,
                }}>
                  {team.length}
                </span>
              )}
            </div>
            <span style={{ fontWeight: 800 }}>Time</span>
          </>
        )}
      </NavLink>

      {/* Favoritos */}
      <NavLink to="/favorites" className={navItem}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
        <span>Favoritos</span>
      </NavLink>

      {/* Conta */}
      <NavLink to="/profile" className={navItem}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
        <span>Conta</span>
      </NavLink>
    </nav>
  );
}
