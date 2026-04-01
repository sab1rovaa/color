import React, { useState } from 'react';
import './App.css';

function App() {
  const [colors, setColors] = useState(["#3498db", "#e74c3c", "#2ecc71", "#f1c40f", "#9b59b6"]);

  const generate = () => {
    const newColors = colors.map(() => '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0'));
    setColors(newColors);
  };

  return (
    <div className="palette-container fade-in">
      <h1>Color Palette 🎨</h1>
      <div className="palette">
        {colors.map((color, i) => (
          <div key={i} className="color-box" style={{ backgroundColor: color }} onClick={() => navigator.clipboard.writeText(color)}>
            <span>{color.toUpperCase()}</span>
          </div>
        ))}
      </div>
      <button className="main-btn" onClick={generate}>Yangi ranglar (Space)</button>
    </div>
  );
}
export default App;