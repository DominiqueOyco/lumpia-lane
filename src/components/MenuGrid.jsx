import { useState, useCallback } from 'react';
import { MENU_ITEMS } from '../data/menuData';
import MenuCard from './MenuCard';
import './MenuGrid.css';

export default function MenuGrid() {
  const [resetKey, setResetKey] = useState(0);

  const handleReset = useCallback(() => {
    setResetKey(k => k + 1);
  }, []);

  return (
    <section className="menu-section">
      <div className="menu-header">
        <div>
          <h2 className="menu-title">Our Menu</h2>
          <p className="menu-subtitle">Authentic Filipino flavors, made with love.</p>
        </div>
        <button className="btn-reset" onClick={handleReset}>
          ↺ Reset All
        </button>
      </div>

      <div className="menu-grid">
        {MENU_ITEMS.map(item => (
          <MenuCard key={`${item.food}-${resetKey}`} item={item} />
        ))}
      </div>
    </section>
  );
}
