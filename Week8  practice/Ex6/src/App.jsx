import React, { useState } from 'react';
import './App.css';

export default function App() {
  const [score, setScore] = useState("");

  const handleScoreChange = (e) => {
    let newScore = e.target.value;
    
    if (newScore === "") {
      setScore("");
      return;
    }

    const numValue = parseInt(newScore, 10);
    if (!isNaN(numValue) && numValue >= 0 && numValue <= 10) {
      setScore(numValue);
    }
  };

  const getProgressBarColor = (currentScore) => {
    if (currentScore === "" || currentScore === 0) return 'transparent';
    if (currentScore < 4) return '#f5b041'; 
    if (currentScore < 7) return '#cddc39'; 
    if (currentScore < 10) return '#aed6f1'; 
    return '#8bc34a'; 
  };


  const progressWidth = score !== "" ? `${(score / 10) * 100}%` : "0%";
  const progressColor = getProgressBarColor(score);

  return (
    <div className="card">
      <h1 className="title">My Score in React</h1>
      
      <div className="input-group">
        <label>Enter a score (0 to 10):</label>
        <input 
          type="number" 
          min="0" 
          max="10" 
          value={score} 
          onChange={handleScoreChange} 
        />
      </div>

      {/* The Progress Bar */}
      <div className="score-bar">
        <div 
          className="score-bar-value" 
          style={{ 
            width: progressWidth, 
            backgroundColor: progressColor 
          }}
        ></div>
      </div>
    </div>
  );
}