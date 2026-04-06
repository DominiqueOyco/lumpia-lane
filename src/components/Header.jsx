import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Header.css';

export default function Header() {
  const { totalItems, setCartOpen } = useCart();

  return (
    <header className="site-header">
      <div className="header-inner">
        {/* Logo */}
        <Link to="/" className="logo-link">
          <span className="logo-text">Lumpia Lane</span>
        </Link>

        {/* Pickup info */}
        <div className="pickup-info">
          <p className="pickup-line">
            <span className="pickup-icon">📍</span>
            Pick up your food at <strong>505 South Laxore Street, Anaheim, CA</strong> every{' '}
            <strong>Monday – Friday from 9AM – 2PM</strong>
          </p>
          <p className="pickup-line">
            <span className="pickup-icon">📍</span>
            Pick up your food at <strong>12528 Sonora Way, 92392-7419 Victorville, CA</strong> every{' '}
            <strong>Weekends from 11AM – 3PM</strong>
          </p>
        </div>

        {/* Cart CTA */}
        <button
          className="cart-btn"
          onClick={() => setCartOpen(true)}
          aria-label={`Open cart, ${totalItems} items`}
        >
          <svg className="cart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
          <span className="cart-label">Cart</span>
          {totalItems > 0 && (
            <span className="cart-badge">{totalItems}</span>
          )}
        </button>
      </div>
    </header>
  );
}
