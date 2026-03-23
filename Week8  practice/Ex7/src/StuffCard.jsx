import React from 'react';

export default function StuffCard({ name, price }) {
  return (
    <div className="stuff-card">
      <div className="stuff-info">
        <span className="stuff-name">{name}</span>
        <br />
        <span className="stuff-price">$ {price}</span>
      </div>
    </div>
  );
}