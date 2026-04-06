import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './MenuCard.css';

export default function MenuCard({ item }) {
  const { food, meats, sizes, priceMap, imageMap, defaultMeat, defaultSize } = item;
  const { addToCart } = useCart();

  const [selectedMeat, setSelectedMeat] = useState(defaultMeat);
  const [selectedSize, setSelectedSize] = useState(defaultSize);
  const [qty, setQty] = useState(1);
  const [imgError, setImgError] = useState(false);
  const [added, setAdded] = useState(false);

  const unitPrice = priceMap[selectedMeat]?.[selectedSize] ?? 0;
  const totalPrice = unitPrice * qty;
  const currentImage = imageMap[selectedMeat];

  function handleQty(delta) {
    setQty(q => Math.min(10, Math.max(0, q + delta)));
  }

  function handleAddToCart() {
    if (qty === 0) return;
    addToCart({
      food,
      meat: selectedMeat,
      size: selectedSize,
      qty,
      unitPrice,
      total: totalPrice,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <article className="menu-card">
      {/* Image */}
      <div className="card-image-wrap">
        {!imgError ? (
          <img
            src={`/images/${currentImage}`}
            alt={`${selectedMeat} ${food}`}
            className="card-image"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="card-image-placeholder">
            <span className="placeholder-emoji">🥟</span>
            <span className="placeholder-label">{food}</span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="card-body">
        <h3 className="card-food-name">{food}</h3>

        {/* Meat toggle */}
        <div className="toggle-group">
          <span className="toggle-label">Meat</span>
          <div className="toggle-pills">
            {meats.map(m => (
              <button
                key={m}
                className={`pill ${selectedMeat === m ? 'pill-active' : ''}`}
                onClick={() => { setSelectedMeat(m); setImgError(false); }}
                aria-pressed={selectedMeat === m}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* Size toggle */}
        <div className="toggle-group">
          <span className="toggle-label">Size</span>
          <div className="toggle-pills">
            {sizes.map(s => (
              <button
                key={s}
                className={`pill ${selectedSize === s ? 'pill-active' : ''}`}
                onClick={() => setSelectedSize(s)}
                aria-pressed={selectedSize === s}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity */}
        <div className="qty-row">
          <span className="toggle-label">Qty</span>
          <div className="qty-control">
            <button
              className="qty-btn"
              onClick={() => handleQty(-1)}
              disabled={qty === 0}
              aria-label="Decrease quantity"
            >−</button>
            <span className="qty-display">{qty}</span>
            <button
              className="qty-btn"
              onClick={() => handleQty(1)}
              disabled={qty === 10}
              aria-label="Increase quantity"
            >+</button>
          </div>
        </div>

        {/* Price */}
        <div className="card-price-row">
          <span className="price-unit">${unitPrice.toFixed(2)} ea.</span>
          <span className="price-total">${totalPrice.toFixed(2)}</span>
        </div>

        {/* Add to cart */}
        <button
          className={`btn-add-cart ${added ? 'btn-add-cart--added' : ''}`}
          onClick={handleAddToCart}
          disabled={qty === 0}
        >
          {added ? '✓ Added!' : 'Add to Cart'}
        </button>
      </div>
    </article>
  );
}
