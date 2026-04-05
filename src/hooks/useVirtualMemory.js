import { useState, useCallback } from 'react';

// Assuming 32-bit architecture
// 10 bits L1 (1024 entries), 10 bits L2 (1024 entries), 12 bits Offset (4096 bytes)

export function useVirtualMemory() {
  const [tlb, setTlb] = useState([]); // Array of { pageNumber, frameNumber }
  const [tlbHits, setTlbHits] = useState(0);
  const [tlbMisses, setTlbMisses] = useState(0);
  const [logs, setLogs] = useState([]);
  
  // State to track animation flow
  // idle -> parse -> tlb-check -> (tlb-hit -> finish) or (tlb-miss -> l1-check -> l2-check -> update-tlb -> finish)
  const [simulationState, setSimulationState] = useState('idle');
  const [currentVA, setCurrentVA] = useState(null);
  
  const [parsedAddress, setParsedAddress] = useState(null);
  const [finalPhysicalAddress, setFinalPhysicalAddress] = useState(null);
  
  // Fake memory tables
  const [l1Table] = useState(new Map());
  const [l2Tables] = useState(new Map());

  const addLog = (msg) => {
    setLogs(prev => [...prev, `> ${msg}`]);
  };

  const getOrGenerateFrame = (l1, l2) => {
    const key = `${l1}-${l2}`;
    if (!l1Table.has(l1)) {
        l1Table.set(l1, Math.floor(Math.random() * 100)); // random ptr to L2
    }
    if (!l2Tables.has(key)) {
        l2Tables.set(key, Math.floor(Math.random() * 0xFFFFF)); // 20-bit physical frame
    }
    return l2Tables.get(key);
  };

  const simulateTranslation = useCallback(async (addressStr, isAuto = false) => {
    setLogs([]);
    setSimulationState('parse');
    setCurrentVA(addressStr);
    setFinalPhysicalAddress(null);
    
    // Parse Address
    let vaNum;
    try {
      vaNum = parseInt(addressStr, 16);
      if (isNaN(vaNum)) throw new Error("Invalid Hex");
    } catch (e) {
      addLog("Error: Invalid Virtual Address. Format should be hex (e.g., 0x12345678).");
      setSimulationState('idle');
      return;
    }

    const offset = vaNum & 0xFFF;
    const l2 = (vaNum >> 12) & 0x3FF;
    const l1 = (vaNum >> 22) & 0x3FF;
    const pageNumber = (vaNum >> 12);
    
    setParsedAddress({ l1, l2, offset, pageNumber });
    addLog(`Step 1: Parse VA → L1: ${l1} (0x${l1.toString(16)}), L2: ${l2} (0x${l2.toString(16)}), Offset: ${offset} (0x${offset.toString(16)})`);
    
    const delay = (ms) => new Promise(r => setTimeout(r, ms));
    const stepTime = isAuto ? 1000 : 2000;

    await delay(stepTime);
    setSimulationState('tlb-check');
    addLog(`Step 2: Checking TLB for Page Number ${pageNumber} (0x${pageNumber.toString(16)})`);

    await delay(stepTime);
    
    const tlbEntry = tlb.find(entry => entry.pageNumber === pageNumber);
    
    if (tlbEntry) {
      // TLB Hit
      setSimulationState('tlb-hit');
      setTlbHits(h => h + 1);
      addLog(`Step 3: TLB HIT! Found Frame Number ${tlbEntry.frameNumber} (0x${tlbEntry.frameNumber.toString(16)})`);
      
      await delay(stepTime);
      setSimulationState('finish');
      const pa = (tlbEntry.frameNumber << 12) | offset;
      setFinalPhysicalAddress(pa);
      addLog(`Step 4: Physical Address Resolved → 0x${pa.toString(16).padStart(8, '0').toUpperCase()}`);
    } else {
      // TLB Miss
      setSimulationState('tlb-miss');
      setTlbMisses(m => m + 1);
      addLog(`Step 3: TLB MISS. Proceeding to Level 1 Page Table...`);
      
      await delay(stepTime);
      setSimulationState('l1-check');
      addLog(`Step 4: Accessing L1 Table at index ${l1}...`);
      
      await delay(stepTime);
      setSimulationState('l2-check');
      addLog(`Step 5: Accessing L2 Table at index ${l2}...`);
      
      const frameNumber = getOrGenerateFrame(l1, l2);
      
      await delay(stepTime);
      setSimulationState('update-tlb');
      addLog(`Step 6: Frame Number resolved: ${frameNumber} (0x${frameNumber.toString(16)}). Updating TLB...`);
      
      // Update TLB (FIFO, max 4 entries for visual simplicity)
      setTlb(prev => {
        const newTlb = [...prev, { pageNumber, frameNumber }];
        if (newTlb.length > 4) {
          addLog(`TLB is full. Evicting oldest entry (FIFO).`);
          newTlb.shift();
        }
        return newTlb;
      });
      
      await delay(stepTime * 0.5);
      setSimulationState('finish');
      const pa = (frameNumber << 12) | offset;
      setFinalPhysicalAddress(pa);
      addLog(`Step 7: Physical Address Resolved → 0x${pa.toString(16).padStart(8, '0').toUpperCase()}`);
    }

    setTimeout(() => {
        setSimulationState('idle');
    }, 4000);
  }, [tlb, l1Table, l2Tables]);

  const reset = () => {
    setTlb([]);
    setTlbHits(0);
    setTlbMisses(0);
    setLogs([]);
    setSimulationState('idle');
    setCurrentVA(null);
    setParsedAddress(null);
    setFinalPhysicalAddress(null);
  };

  return {
    tlb, tlbHits, tlbMisses, logs,
    simulationState, currentVA, parsedAddress, finalPhysicalAddress,
    simulateTranslation, reset
  };
}
