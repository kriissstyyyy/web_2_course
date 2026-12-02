import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PrimaryButton from '../components/PrimaryButton';
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart
} from '../redux/actions/cartActions';
import './CartPage.css';

function CartPage() {
  const items = useSelector((state) => state.items);
  const dispatch = useDispatch();

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + (item.price || 0) * item.quantity,
    0
  );

  return (
    <div className="cart-page">
      <Header />
      <main className="cart-main">
        <div className="cart-header-row">
          <h1 className="cart-title">Shopping Cart</h1>
          {items.length > 0 && (
            <button className="cart-clear" onClick={() => dispatch(clearCart())}>
              Clear cart
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is empty</p>
            <Link to="/catalog">
              <PrimaryButton>Go to Catalog</PrimaryButton>
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-list">
              {items.map((item) => (
                <article key={`${item.id}-${item.color}`} className="cart-item">
                  <div className="cart-item-img-wrap">
                    <img src={item.image} alt={item.name} className="cart-item-img" />
                  </div>
                  <div className="cart-item-info">
                    <h3 className="cart-item-name">{item.name}</h3>
                    <p className="cart-item-meta">
                      Type: {item.type}
                      <span className="cart-color-dot" style={{ background: item.colorHex }} />
                      Color: {item.color}
                    </p>
                    <p className="cart-item-price">
                      ${(item.price || 0).toLocaleString()} each
                    </p>
                  </div>
                  <div className="cart-item-qty">
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => dispatch(decreaseQuantity(item.id, item.color))}
                    >
                      −
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => dispatch(increaseQuantity(item.id, item.color))}
                    >
                      +
                    </button>
                  </div>
                  <div className="cart-item-total">
                    ${((item.price || 0) * item.quantity).toLocaleString()}
                  </div>
                  <button
                    type="button"
                    className="cart-item-remove"
                    onClick={() => dispatch(removeFromCart(item.id, item.color))}
                  >
                    ×
                  </button>
                </article>
              ))}
            </div>

            <div className="cart-summary">
              <div className="cart-summary-row">
                <span>Items</span>
                <span>{totalItems}</span>
              </div>
              <div className="cart-summary-row cart-summary-total">
                <span>Total</span>
                <span>${totalPrice.toLocaleString()}</span>
              </div>
              <div className="cart-summary-actions">
                <Link to="/catalog" className="cart-link-btn">
                  Continue shopping
                </Link>
                <PrimaryButton>Checkout</PrimaryButton>
              </div>
            </div>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default CartPage;
