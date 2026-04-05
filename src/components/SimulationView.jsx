import React from 'react';
import { TopSection } from './TopSection';
import { VisualizationFlow } from './VisualizationFlow';
import { SidePanel } from './SidePanel';
import { LogViewer } from './LogViewer';
import { useVirtualMemory } from '../hooks/useVirtualMemory';

export function SimulationView() {
  const {
    tlb, tlbHits, tlbMisses, logs,
    simulationState, currentVA, parsedAddress, finalPhysicalAddress,
    simulateTranslation, reset
  } = useVirtualMemory();

  return (
    <div className="simulation-view fade-in">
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
  );
}
