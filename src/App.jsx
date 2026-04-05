import React from 'react'
import { TopSection } from './components/TopSection'
import { VisualizationFlow } from './components/VisualizationFlow'
import { SidePanel } from './components/SidePanel'
import { LogViewer } from './components/LogViewer'
import { useVirtualMemory } from './hooks/useVirtualMemory'
import './index.css'

function App() {
  const {
    tlb, tlbHits, tlbMisses, logs,
    simulationState, currentVA, parsedAddress, finalPhysicalAddress,
    simulateTranslation, reset
  } = useVirtualMemory();

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <TopSection onTranslate={simulateTranslation} onReset={reset} />
      
      <div className="grid-container">
        <VisualizationFlow 
          simulationState={simulationState}
          currentVA={currentVA}
          parsedAddress={parsedAddress}
          finalPhysicalAddress={finalPhysicalAddress}
        />
        <SidePanel tlb={tlb} tlbHits={tlbHits} tlbMisses={tlbMisses} />
      </div>
      
      <LogViewer logs={logs} />
    </div>
  )
}

export default App
