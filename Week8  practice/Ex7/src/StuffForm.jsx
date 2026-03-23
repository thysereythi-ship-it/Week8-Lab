import React, { useState } from 'react';
import './App.css'; 

export default function StuffForm({ onAdd }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); 
    
    if (!name.trim() || !price) return;

    onAdd(name, parseFloat(price));

    setName('');
    setPrice('');
  };

  return (
    <form className="stuff-form" onSubmit={handleSubmit}>
      <div className="input-group">
        <label>Stuff name</label>
        <input 
          type="text" 
          placeholder="Banana"
          value={name} 
          onChange={(e) => setName(e.target.value)} 
        />
      </div>
      <div className="input-group">
        <label>Stuff price</label>
        <input 
          type="number" 
          placeholder="15"
          value={price} 
          onChange={(e) => setPrice(e.target.value)} 
        />
      </div>
      <button type="submit" className="add-btn">Add Stuff</button>
    </form>
  );
}