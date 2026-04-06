import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ContactPage.css';

const LOCATIONS = [
  {
    value: 'anaheim',
    label: '505 South Laxore Street, Anaheim, CA',
    days: 'Monday – Friday',
    timeSlots: ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM'],
  },
  {
    value: 'victorville',
    label: '12528 Sonora Way, Victorville, CA 92392',
    days: 'Weekends',
    timeSlots: ['11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM'],
  },
];

export default function ContactPage() {
  const navigate = useNavigate();
  const { cartItems, grandTotal } = useCart();

  const today = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState({
    name: '',
    date: '',
    location: '',
    time: '',
  });
  const [errors, setErrors] = useState({});

  const selectedLocation = LOCATIONS.find(l => l.value === form.location);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value, ...(name === 'location' ? { time: '' } : {}) }));
    setErrors(err => ({ ...err, [name]: '' }));
  }

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required.';
    if (!form.date) e.date = 'Please select a pickup date.';
    if (!form.location) e.location = 'Please select a pickup location.';
    if (!form.time) e.time = 'Please select a pickup time.';
    if (cartItems.length === 0) e.cart = 'Your cart is empty. Add items before scheduling.';
    return e;
  }

  function handleSchedule(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    navigate('/confirmation', {
      state: {
        customer: {
          ...form,
          locationLabel: selectedLocation?.label,
        },
        cartItems,
        grandTotal,
      },
    });
  }

  return (
    <div className="contact-page">
      <div className="contact-inner">
        <button className="btn-go-back" onClick={() => navigate(-1)}>
          ← Go Back
        </button>

        <h1 className="contact-title">Schedule Your Pick-Up</h1>
        <p className="contact-sub">Fill in your details below and we'll have your order ready.</p>

        {errors.cart && <div className="error-banner">{errors.cart}</div>}

        <form className="contact-form" onSubmit={handleSchedule} noValidate>
          {/* Name */}
          <div className="field">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Maria Santos"
              className={errors.name ? 'input-error' : ''}
            />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>

          {/* Date */}
          <div className="field">
            <label htmlFor="date">Pickup Date</label>
            <input
              type="date"
              id="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              min={today}
              className={errors.date ? 'input-error' : ''}
            />
            {errors.date && <span className="field-error">{errors.date}</span>}
          </div>

          {/* Location */}
          <div className="field">
            <label htmlFor="location">Pickup Location</label>
            <select
              id="location"
              name="location"
              value={form.location}
              onChange={handleChange}
              className={errors.location ? 'input-error' : ''}
            >
              <option value="">Select a location…</option>
              {LOCATIONS.map(l => (
                <option key={l.value} value={l.value}>
                  {l.label} ({l.days})
                </option>
              ))}
            </select>
            {errors.location && <span className="field-error">{errors.location}</span>}
          </div>

          {/* Time */}
          <div className="field">
            <label htmlFor="time">Pickup Time</label>
            <select
              id="time"
              name="time"
              value={form.time}
              onChange={handleChange}
              disabled={!selectedLocation}
              className={errors.time ? 'input-error' : ''}
            >
              <option value="">
                {selectedLocation ? 'Select a time…' : 'Select a location first'}
              </option>
              {selectedLocation?.timeSlots.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            {errors.time && <span className="field-error">{errors.time}</span>}
          </div>

          {/* Order summary preview */}
          {cartItems.length > 0 && (
            <div className="order-preview">
              <h3 className="preview-title">Order Summary</h3>
              <ul className="preview-list">
                {cartItems.map(item => (
                  <li key={item.id} className="preview-item">
                    <span>{item.food} — {item.meat}, {item.size} × {item.qty}</span>
                    <span>${item.total.toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <div className="preview-total">
                <span>Total</span>
                <strong>${grandTotal.toFixed(2)}</strong>
              </div>
            </div>
          )}

          <button type="submit" className="btn-schedule-submit">
            Schedule Pick-Up →
          </button>
        </form>
      </div>
    </div>
  );
}
