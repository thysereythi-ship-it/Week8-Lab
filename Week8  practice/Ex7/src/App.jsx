import React, { useState } from 'react';
import StuffForm from './StuffForm';
import StuffCard from './StuffCard';

export default function App() {
  const [stuffs, setStuffs] = useState([
    { id: 1, name: 'Banana', price: 54.5 },
    { id: 2, name: 'Computer', price: 100.5 },
    { id: 3, name: 'Table', price: 60 }
  ]);

  const handleAddStuff = (newName, newPrice) => {
    console.log(`A new object named ${newName}, price ${newPrice}$ will be added to the list`);

    const newStuff = {
      id: Date.now(), 
      name: newName,
      price: newPrice
    };

    setStuffs([...stuffs, newStuff]);
  };

  return (
    <div className="app-container">
      <StuffForm onAdd={handleAddStuff} />
      
      <div className="stuff-list">
        {stuffs.map((item) => (
          <StuffCard 
            key={item.id} 
            name={item.name} 
            price={item.price} 
          />
        ))}
      </div>
    </div>
  );
}