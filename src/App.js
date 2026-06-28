import React, { useState, useEffect } from 'react';
import Dice from './Dice';
import './App.css';

const STORAGE_KEY = 'dice-history';

function App() {
  const [diceValue, setDiceValue] = useState(1);
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  }, [history]);

  function rollDice() {
    const result = Math.floor(Math.random() * 6) + 1;
    setDiceValue(result);
    setHistory((prev) => [result, ...prev]);
  }

  function clearHistory() {
    setHistory([]);
  }

  return (
    <div className="app">
      <h1 className="app-title">3D Dice</h1>
      <p className="app-subtitle">Lanceur de dé interactif</p>

      <div className="dice-wrapper">
        <div className="dice-canvas">
          <Dice value={diceValue} />
        </div>
        <div className="dice-value-badge">Face {diceValue}</div>
      </div>

      <button className="roll-btn" onClick={rollDice}>
        Lancer le dé
      </button>

      <div className="history">
        <div className="history-header">
          <h2>Historique — {history.length} lancer{history.length !== 1 ? 's' : ''}</h2>
          {history.length > 0 && (
            <button className="clear-btn" onClick={clearHistory}>
              Effacer
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <p className="empty">Aucun lancer pour l'instant.</p>
        ) : (
          <ol className="history-list">
            {history.map((val, idx) => (
              <li key={idx} className="history-item">
                <span className="roll-label">
                  Lancer {history.length - idx}
                </span>
                <span className="roll-number">{val}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}

export default App;
