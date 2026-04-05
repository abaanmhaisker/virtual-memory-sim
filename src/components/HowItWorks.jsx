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
      <div className="content-card">
        <h3>The Math! (How do we translate?)</h3>
        <p>A Virtual Address is split into parts. Usually, in a 32-bit system with 4KB pages, it's divided like this:</p>
        
        <div className="math-box">
          Virtual Address = [ Page Number (Top 20 bits) ] + [ Offset (Bottom 12 bits) ]
        </div>
        
        <ul className="simple-list" style={{ marginTop: '15px' }}>
          <li><strong>Step 1:</strong> Extract the <em>Page Number</em>. The computer searches the Page Table to find the corresponding physical <em>Frame Number</em>.</li>
          <li><strong>Step 2:</strong> Keep the <em>Offset</em> exactly the same.</li>
          <li><strong>Step 3:</strong> Combine them mathematically!</li>
        </ul>

        <div className="math-box success" style={{ color: 'var(--neon-green)' }}>
          Physical Address = [ Frame Number ] + [ Offset ]
        </div>
      </div>
    </div>
  );
}

