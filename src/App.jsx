import React, { useState } from 'react'
import { Tabs } from './components/Tabs'
import { SimulationView } from './components/SimulationView'
import { HowItWorks } from './components/HowItWorks'
import './index.css'

function App() {
  const [activeTab, setActiveTab] = useState('simulation');

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Virtual Memory Simulation</h1>
        <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
      </header>

      <main className="tab-content">
        {activeTab === 'simulation' ? <SimulationView /> : <HowItWorks />}
      </main>
    </div>
  )
}

export default App
