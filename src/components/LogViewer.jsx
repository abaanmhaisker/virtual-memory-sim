import React, { useEffect, useRef } from 'react';
import './components.css';

export function LogViewer({ logs }) {
  const endRef = useRef(null);

  useEffect(() => {
    if (endRef.current) {
        endRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  return (
    <div className="log-viewer glass-panel">
      {logs.map((log, idx) => (
        <div key={idx} className="log-entry">{log}</div>
      ))}
      <div ref={endRef} />
    </div>
  );
}
