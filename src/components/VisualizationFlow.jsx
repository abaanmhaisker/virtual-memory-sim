import React from 'react';
import './components.css';

export function VisualizationFlow({
  simulationState,
  currentVA,
  parsedAddress,
  finalPhysicalAddress
}) {
  
  const getBlockClass = (targetStates) => {
    if (simulationState === 'idle') return 'block-node';
    if (targetStates.includes(simulationState)) {
      if (simulationState === 'tlb-hit' && targetStates.includes('tlb-hit')) return 'block-node success';
      if (simulationState === 'tlb-miss' && targetStates.includes('tlb-miss')) return 'block-node fail';
      return 'block-node active';
    }
    return 'block-node';
  };

  const getArrowClass = (targetStates) => {
    return targetStates.includes(simulationState) ? 'flow-arrow active' : 'flow-arrow';
  };

  return (
    <div className="glass-panel vis-container">
      <div className={getBlockClass(['parse', 'tlb-check'])}>
        <h3 className="neon-text-cyan">Virtual Address</h3>
        <p>{currentVA || '----------'}</p>
        
        {parsedAddress && (
          <div className="address-parts">
            <span>L1: 0x{parsedAddress.l1.toString(16)}</span>
            <span>L2: 0x{parsedAddress.l2.toString(16)}</span>
            <span>Off: 0x{parsedAddress.offset.toString(16)}</span>
          </div>
        )}
      </div>

      <div className={getArrowClass(['tlb-check'])}>↓</div>

      <div className={getBlockClass(['tlb-check', 'tlb-hit', 'tlb-miss'])}>
        <h3 className="neon-text-cyan">TLB</h3>
        <p>Translation Lookaside Buffer</p>
        {simulationState === 'tlb-hit' && <span style={{color: 'var(--neon-green)'}}>HIT</span>}
        {simulationState === 'tlb-miss' && <span style={{color: 'var(--neon-red)'}}>MISS</span>}
      </div>

      <div className="flex-row">
        {/* TLB MISS Path */}
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
           <div className={getArrowClass(['tlb-miss', 'l1-check'])}>↙ (Miss)</div>
           
           <div className={getBlockClass(['l1-check'])}>
             <h3 className="neon-text-cyan">L1 Page Table</h3>
           </div>
           
           <div className={getArrowClass(['l2-check'])}>↓</div>
           
           <div className={getBlockClass(['l2-check'])}>
             <h3 className="neon-text-cyan">L2 Page Table</h3>
           </div>
           
           <div className={getArrowClass(['update-tlb'])}>↓</div>
           
           <div className={getBlockClass(['update-tlb', 'finish'])} style={{fontSize: '0.8em'}}>
             <p>Fetch Frame</p>
           </div>
        </div>
        
        {/* TLB HIT Path */}
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', marginLeft: '40px'}}>
           <div className={getArrowClass(['tlb-hit'])}>↘ (Hit)</div>
           <div style={{width: '2px', height: '140px', background: simulationState === 'tlb-hit' ? 'var(--neon-green)' : 'rgba(255,255,255,0.1)', marginTop: '10px'}} />
        </div>
      </div>
      
      <div className={getArrowClass(['finish'])}>↓</div>

      <div className={getBlockClass(['finish'])}>
        <h3 className="neon-text-cyan">Physical Address</h3>
        <p style={{fontFamily: 'monospace', fontSize: '1.2em', color: finalPhysicalAddress ? 'var(--neon-green)' : 'inherit'}}>
          {finalPhysicalAddress 
            ? `0x${finalPhysicalAddress.toString(16).padStart(8, '0').toUpperCase()}` 
            : '----------'
          }
        </p>
      </div>

    </div>
  );
}
