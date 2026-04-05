import React from 'react';

export function Tabs({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'simulation', label: 'Simulation' },
    { id: 'how-it-works', label: 'How It Works' }
  ];

  return (
    <div className="tabs-container">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`tab-item ${activeTab === tab.id ? 'active' : ''}`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
