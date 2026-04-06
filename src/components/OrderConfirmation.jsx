import { useLocation, useNavigate } from 'react-router-dom';
import './OrderConfirmation.css';

export default function OrderConfirmation() {
  const { state } = useLocation();
  const navigate = useNavigate();

  // Guard: if navigated here directly without state
  if (!state) {
    return (
      <div className="confirm-page">
        <div className="confirm-inner">
          <p>No order found.</p>
          <button className="btn-back-home" onClick={() => navigate('/')}>← Back to Menu</button>
        </div>
      </div>
    );
  }

  const { customer, cartItems, grandTotal } = state;

  function formatDate(dateStr) {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('-');
    const d = new Date(Number(year), Number(month) - 1, Number(day));
    return d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  }

  return (
    <div className="confirm-page">
      <div className="confirm-inner">
        {/* Success header */}
        <div className="confirm-hero">
          <div className="confirm-check">✓</div>
          <h1 className="confirm-title">Thank You for Your Order!</h1>
          <p className="confirm-sub">
            We'll have everything ready for you at pickup. See you soon, <strong>{customer.name}</strong>!
          </p>
        </div>

        {/* Pickup details */}
        <section className="confirm-section">
          <h2 className="section-heading">Pickup Details</h2>
          <dl className="detail-grid">
            <div className="detail-row">
              <dt>Name</dt>
              <dd>{customer.name}</dd>
            </div>
            <div className="detail-row">
              <dt>Date</dt>
              <dd>{formatDate(customer.date)}</dd>
            </div>
            <div className="detail-row">
              <dt>Location</dt>
              <dd>{customer.locationLabel}</dd>
            </div>
            <div className="detail-row">
              <dt>Time</dt>
              <dd>{customer.time}</dd>
            </div>
          </dl>
        </section>

        {/* Order items */}
        <section className="confirm-section">
          <h2 className="section-heading">Order Summary</h2>
          <ul className="confirm-list">
            {cartItems.map((item, i) => (
              <li key={i} className="confirm-item">
                <div className="confirm-item-info">
                  <span className="confirm-item-name">{item.food}</span>
                  <span className="confirm-item-meta">
                    {item.meat} · {item.size} · Qty {item.qty}
                  </span>
                </div>
                <span className="confirm-item-price">${item.total.toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="confirm-total">
            <span>Grand Total</span>
            <strong>${Number(grandTotal).toFixed(2)}</strong>
          </div>
        </section>

        <button className="btn-back-home" onClick={() => navigate('/')}>
          ← Back to Menu
        </button>
      </div>
    </div>
  );
}
