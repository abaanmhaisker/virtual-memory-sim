import React from 'react';

export function HowItWorks() {
  return (
    <div className="how-it-works fade-in">
      <h2>How Virtual Memory Works</h2>
      
      <div className="content-card">
        <h3>The Core Concept</h3>
        <p>
          Programs think they have all the memory to themselves (Virtual Memory), but in reality, they share the physical RAM. The computer automatically translates these fake "virtual" addresses into real physical ones on the fly.
        </p>
        
        <div className="diagram-container">
          <div className="diagram-box cpu"><strong>1. App Request</strong><br/>Virtual Address</div>
          <div className="arrow">➔</div>
          <div className="diagram-box tlb"><strong>2. TLB Check</strong><br/>Fast Cache</div>
          <div className="arrow">➔</div>
          <div className="diagram-box table"><strong>3. Page Table</strong><br/>Master Directory</div>
          <div className="arrow">➔</div>
          <div className="diagram-box ram"><strong>4. RAM</strong><br/>Physical Memory</div>
        </div>
      </div>

      <div className="content-card">
        <h3>Key Terms (Simplified)</h3>
        <ul className="simple-list">
          <li><strong>TLB:</strong> A super-fast cheat sheet. If the translation was done recently, it's found here instantly, saving huge amounts of time.</li>
          <li><strong>Page Table:</strong> The main index that maps Virtual Addresses to actual Physical RAM if the TLB misses.</li>
          <li><strong>Offset:</strong> The exact byte location inside a memory chunk. The offset stays exactly the same during translation.</li>
        </ul>
      </div>
    </div>
  );
}

