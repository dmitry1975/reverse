import { useState, useEffect } from 'react';

interface BoardProps {
  rows: number;
  cols: number;
  updateKey: number;
  colorA: string;
  colorB: string;
  victory: () => void;
}

export default function Board({ rows, cols, updateKey, colorA, colorB, victory }: BoardProps) {
  // cells array: false = colorA (start), true = colorB (target)
  const [cells, setCells] = useState<boolean[]>([]);
  const [steps, setSteps] = useState(0);
  const [won, setWon] = useState(false);

  // Initialize and reset board
  useEffect(() => {
    console.log(`Resetting board to size: ${rows}x${cols}`);
    const initialCells = Array(rows * cols).fill(false);
    setCells(initialCells);
    setSteps(0);
    setWon(false);
  }, [rows, cols, updateKey]);

  const toggleCell = (id: number, currentCells: boolean[]) => {
    if (id >= 0 && id < currentCells.length) {
      currentCells[id] = !currentCells[id];
    }
  };

  const handleTap = (id: number, r: number, c: number) => {
    if (won) return;

    setSteps(prev => prev + 1);

    const nextCells = [...cells];

    // Toggle current cell
    toggleCell(id, nextCells);

    // Toggle right neighbor (same row, col + 1)
    if (c + 1 < cols) {
      toggleCell(rows * r + (c + 1), nextCells);
    }
    // Toggle left neighbor (same row, col - 1)
    if (c - 1 >= 0) {
      toggleCell(rows * r + (c - 1), nextCells);
    }
    // Toggle top neighbor (same col, row - 1)
    if (r - 1 >= 0) {
      toggleCell(rows * (r - 1) + c, nextCells);
    }
    // Toggle bottom neighbor (same col, row + 1)
    if (r + 1 < rows) {
      toggleCell(rows * (r + 1) + c, nextCells);
    }

    setCells(nextCells);

    // Check victory: all cells are true (colorB)
    const allCompleted = nextCells.every(val => val === true);
    if (allCompleted) {
      setWon(true);
    }
  };

  const closeVictoryModal = () => {
    setWon(false);
    victory();
  };

  return (
    <div className="game-board-container">
      <div className="game-stats">
        <span className="moves-count">Moves: {steps}</span>
      </div>

      <div 
        className="game-grid" 
        style={{
          gridTemplateRows: `repeat(${rows}, 1fr)`,
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
        }}
      >
        {cells.map((isTargetColor, index) => {
          const r = Math.floor(index / cols);
          const c = index % cols;
          return (
            <button
              key={index}
              onClick={() => handleTap(index, r, c)}
              className={`grid-cell ${isTargetColor ? 'cell-target' : 'cell-start'}`}
              style={{
                backgroundColor: isTargetColor ? colorB : colorA,
                // Add soft dynamic box shadow based on current color
                boxShadow: `0 4px 12px ${isTargetColor ? colorB + '40' : colorA + '40'}`
              }}
              aria-label={`Cell at row ${r + 1}, column ${c + 1}`}
            />
          );
        })}
      </div>

      {won && (
        <div className="victory-overlay">
          <div className="victory-modal">
            <h2 className="victory-title">Victory! 🎉</h2>
            <p className="victory-text">
              You completed the board in <strong className="highlight">{steps}</strong> steps.
            </p>
            <button className="victory-btn" onClick={closeVictoryModal}>
              Next Level
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
