import React, { useState } from 'react';
import OrderCard from './OrderCard';
import CheckoutButton from './CheckoutButton';
import './App.css';

export default function App() {
  const [orders, setOrders] = useState([
    { id: 1, name: "Banana", price: 54.6, quantity: 3 },
    { id: 2, name: "Computer", price: 100.5, quantity: 4 },
    { id: 3, name: "Table", price: 107.0, quantity: 0 }
  ]);

  const handleQuantityChange = (id, delta) => {
    const updatedOrders = orders.map(item => {
      if (item.id === id) {
        const newQuantity = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    });
    setOrders(updatedOrders);
  };

  const totalPrice = orders.reduce((acc, item) => {
    return acc + (item.price * item.quantity);
  }, 0);

  return (
    <div className="app-shell">
      <h1 className="main-title">Your orders</h1>
      
      <div className="order-list">
        {orders.map(order => (
          <OrderCard 
            key={order.id} 
            item={order} 
            onQuantityChange={handleQuantityChange} 
          />
        ))}
      </div>

      <CheckoutButton total={totalPrice} />
    </div>
  );
}