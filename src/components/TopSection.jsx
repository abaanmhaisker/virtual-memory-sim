import React from 'react';
import './components.css';

export function TopSection({ onTranslate, onReset }) {
  const [val, setVal] = React.useState('0x12345678');
  const [isAuto, setIsAuto] = React.useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    onTranslate(val, isAuto);
  };

  return (
    <div className="glass-panel top-section">
      <div className="header">
        <h1 className="neon-text-cyan">Virtual Memory Translator</h1>
        <p className="subtitle">Simulating Multi-Level Page Tables & TLB</p>
      </div>
      
      <form onSubmit={handleSubmit} className="controls">
        <div className="input-group">
          <label>Virtual Address (Hex)</label>
          <input 
            type="text" 
            value={val}
            onChange={(e) => setVal(e.target.value)}
            className="neon-input" 
          />
        </div>
        
        <div className="toggle-group">
          <label>
            <input 
              type="checkbox" 
              checked={isAuto}
              onChange={(e) => setIsAuto(e.target.checked)} 
            />
            Auto Simulation
          </label>
        </div>

        <div className="buttons-group">
          <button type="submit" className="glow-btn">Translate</button>
          <button type="button" className="glow-btn outline" onClick={onReset}>Reset</button>
        </div>
      </form>
    </div>
  );
}
