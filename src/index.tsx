import { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import Board from './components/Board';
import './css/custom.css';

function App() {
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(3);
  const [updateKey, setUpdateKey] = useState(0);
  const [colorA, setColorA] = useState('#ff4a4a'); // vibrant red
  const [colorB, setColorB] = useState('#2dd4bf'); // vibrant teal

  // Sync state colors with CSS Variables on root
  useEffect(() => {
    document.documentElement.style.setProperty('--color-a', colorA);
  }, [colorA]);

  useEffect(() => {
    document.documentElement.style.setProperty('--color-b', colorB);
  }, [colorB]);

  const reShape = (num: number) => {
    console.log("reShape (rows x cols): ", num, "x", num);
    setRows(num);
    setCols(num);
    setUpdateKey(prev => prev + 1); // trigger a board reset
  };

  const handleVictory = () => {
    console.log("Victory! from parent");
    // Advance to next size
    if (rows < 5) {
      reShape(rows + 1);
    } else {
      reShape(3);
    }
  };

  return (
    <div className="app-container">
      <header className="game-header">
        <h1 className="game-title">Reverse All</h1>
        <div className="color-selectors">
          <div className="color-selector-wrapper">
            <span className="label">From</span>
            <label 
              className="color-box" 
              style={{ backgroundColor: colorA }}
              title="Change starting color"
            >
              <input 
                type="color" 
                value={colorA} 
                onChange={(e) => setColorA(e.target.value)} 
                className="hidden-color-input"
              />
            </label>
          </div>
          <span className="arrow">&#10143;</span>
          <div className="color-selector-wrapper">
            <span className="label">To</span>
            <label 
              className="color-box" 
              style={{ backgroundColor: colorB }}
              title="Change target color"
            >
              <input 
                type="color" 
                value={colorB} 
                onChange={(e) => setColorB(e.target.value)} 
                className="hidden-color-input"
              />
            </label>
          </div>
        </div>
      </header>

      <main className="game-main">
        <Board
          rows={rows}
          cols={cols}
          updateKey={updateKey}
          colorA={colorA}
          colorB={colorB}
          victory={handleVictory}
        />
      </main>

      <footer className="game-footer">
        <div className="size-selector-container">
          <button 
            className={`size-btn ${rows === 3 ? 'active' : ''}`}
            onClick={() => reShape(3)}
            style={{ borderColor: colorA }}
          >
            3x3
          </button>
          <button 
            className={`size-btn ${rows === 4 ? 'active' : ''}`}
            onClick={() => reShape(4)}
            style={{ borderColor: '#6b7280' }}
          >
            4x4
          </button>
          <button 
            className={`size-btn ${rows === 5 ? 'active' : ''}`}
            onClick={() => reShape(5)}
            style={{ borderColor: colorB }}
          >
            5x5
          </button>
        </div>
      </footer>
    </div>
  );
}

const container = document.getElementById('app');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}
