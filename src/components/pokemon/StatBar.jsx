import { useEffect, useRef } from 'react';

const STAT_NAMES = {
  hp: 'HP', attack: 'Ataque', defense: 'Defesa',
  'special-attack': 'Atq. Esp.', 'special-defense': 'Def. Esp.', speed: 'Velocidade',
};

const statColor = (val) =>
  val >= 100 ? '#38BF4B' : val >= 70 ? '#F4D23C' : val >= 45 ? '#FF9741' : '#CE416B';

export default function StatBar({ stat, value, max = 255 }) {
  const barRef = useRef(null);
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    bar.style.width = '0%';
    requestAnimationFrame(() => {
      bar.style.width = `${Math.min((value / max) * 100, 100)}%`;
    });
  }, [value, max]);

  return (
    <div className="stat-row">
      <span className="stat-name">{STAT_NAMES[stat] || stat}</span>
      <span className="stat-value" style={{ color: statColor(value) }}>{value}</span>
      <div className="stat-bar-bg">
        <div
          ref={barRef}
          className="stat-bar-fill"
          style={{ background: statColor(value), transition: 'width 0.8s cubic-bezier(.4,0,.2,1)' }}
        />
      </div>
    </div>
  );
}
