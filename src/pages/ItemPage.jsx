import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PrimaryButton from '../components/PrimaryButton';
import Loader from '../components/Loader';
import { getAirplaneById } from '../api/airplanesApi';
import { resolveImage } from '../utils/imageMap';
import { addToCart } from '../redux/actions/cartActions';
import './ItemPage.css';

const COLORS = [
  { name: 'White', hex: '#f8fafc' },
  { name: 'Sky Blue', hex: '#38bdf8' },
  { name: 'Navy', hex: '#1e3a5f' },
  { name: 'Red', hex: '#ef4444' },
  { name: 'Gold', hex: '#eab308' }
];

function ItemPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [color, setColor] = useState(COLORS[0].name);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const fetchItem = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getAirplaneById(id);
        await new Promise((resolve) => setTimeout(resolve, 600));
        if (!cancelled) setItem(data);
      } catch (err) {
        if (!cancelled) {
          setError('Item not found');
          setItem(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchItem();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const selectedColor = COLORS.find((c) => c.name === color) || COLORS[0];

  const handleAddToCart = () => {
    if (!item) return;
    const price = Math.round((item.passengers || 100) * 120000);
    dispatch(
      addToCart({
        id: item.id,
        name: item.name,
        type: item.type,
        image: resolveImage(item.image),
        color: selectedColor.name,
        colorHex: selectedColor.hex,
        quantity,
        price
      })
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="item-page">
      <Header />
      <main className="item-main">
        <Link to="/catalog" className="item-back">← Back to Catalog</Link>

        {loading && <Loader />}

        {error && !loading && (
          <div>
            <p className="item-not-found">{error}</p>
            <Link to="/catalog">
              <PrimaryButton>Back to Catalog</PrimaryButton>
            </Link>
          </div>
        )}

        {!loading && item && (
          <div className="item-layout">
            <div className="item-gallery">
              <img src={resolveImage(item.image)} alt={item.name} className="item-image" />
            </div>
            <div className="item-info">
              <span className="item-type">{item.type}</span>
              <h1 className="item-title">{item.name}</h1>
              <p className="item-description">{item.description}</p>
              <div className="item-specs">
                <div className="spec">
                  <span className="spec-label">Passengers</span>
                  <span className="spec-value">{item.passengers}</span>
                </div>
                <div className="spec">
                  <span className="spec-label">Fuel volume</span>
                  <span className="spec-value">{Number(item.fuelVolume).toLocaleString()} L</span>
                </div>
                <div className="spec">
                  <span className="spec-label">Type</span>
                  <span className="spec-value">{item.type}</span>
                </div>
              </div>

              <div className="item-options">
                <div className="option-block">
                  <span className="option-label">Color</span>
                  <div className="color-list">
                    {COLORS.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        className={`color-swatch ${color === c.name ? 'active' : ''}`}
                        style={{ background: c.hex }}
                        title={c.name}
                        onClick={() => setColor(c.name)}
                      />
                    ))}
                  </div>
                  <span className="option-value">{color}</span>
                </div>

                <div className="option-block">
                  <span className="option-label">Quantity</span>
                  <div className="qty-controls">
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    >
                      −
                    </button>
                    <span className="qty-value">{quantity}</span>
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => setQuantity((q) => q + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="item-actions">
                <PrimaryButton onClick={handleAddToCart}>
                  {added ? 'Added!' : 'Add to cart'}
                </PrimaryButton>
                <Link to="/cart" className="item-cart-link">
                  View cart
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default ItemPage;
