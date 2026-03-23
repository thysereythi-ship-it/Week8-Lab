import React from 'react';

export default function OrderCard({ item, onQuantityChange }) {
  const { name, price, quantity } = item;

  return (
    <div className="order-card">
      <div className="item-details">
        <span className="item-name">{name}</span>
        <span className="item-price">$ {price}</span>
      </div>
      
      <div className="controls">
        {/* Step Q6: Disable minus button if quantity is 0 */}
        <button 
          className="btn-minus"
          onClick={() => onQuantityChange(item.id, -1)}
          disabled={quantity === 0}
          style={{ backgroundColor: quantity === 0 ? '#bfbfbf' : '#8bc34a' }}
        >
          -
        </button>
        
        <span className="quantity-display">{quantity}</span>
        
        <button 
          className="btn-plus"
          onClick={() => onQuantityChange(item.id, 1)}
        >
          +
        </button>
      </div>
    </div>
  );
}