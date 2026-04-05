import React from 'react';
import './components.css';

export function SidePanel({ tlb, tlbHits, tlbMisses }) {
  const total = tlbHits + tlbMisses;
  const hitRate = total === 0 ? 0 : Math.round((tlbHits / total) * 100);

  return (
    <div className="glass-panel side-panel">
      <h3 className="neon-text-cyan">TLB Cache</h3>
      <table className="tlb-table">
        <thead>
          <tr>
            <th>Page Num (Tag)</th>
            <th>Frame Num</th>
          </tr>
        </thead>
        <tbody>
          {tlb.map((entry, idx) => (
            <tr key={idx}>
              <td>0x{entry.pageNumber.toString(16).toUpperCase()}</td>
              <td>0x{entry.frameNumber.toString(16).toUpperCase()}</td>
            </tr>
          ))}
          {tlb.length === 0 && (
            <tr>
              <td colSpan="2" style={{textAlign: 'center', opacity: 0.5}}>TLB is empty</td>
            </tr>
          )}
        </tbody>
      </table>
      
      <div className="tlb-stats">
        <div className="stat-box">
          <span className="stat-label">Hits</span>
          <span className="stat-value" style={{color: 'var(--neon-green)'}}>{tlbHits}</span>
        </div>
        <div className="stat-box">
          <span className="stat-label">Misses</span>
          <span className="stat-value" style={{color: 'var(--neon-red)'}}>{tlbMisses}</span>
        </div>
        <div className="stat-box">
          <span className="stat-label">Hit Rate</span>
          <span className="stat-value">{hitRate}%</span>
        </div>
      </div>
    </div>
  );
}
