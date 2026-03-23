import React from 'react';

export default function CheckoutButton({ total }) {
  return (
    <div className="checkout-container">
      <button className="checkout-btn">
        <span>Checkout</span>
        <span className="total-value">$ {total.toFixed(1)}</span>
      </button>
    </div>
  );
}