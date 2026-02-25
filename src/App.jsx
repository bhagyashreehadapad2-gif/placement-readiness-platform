import React, { useState } from 'react'
import './App.css'

function App() {
  const [checklist, setChecklist] = useState({
    uiBuilt: false,
    logicWorking: false,
    testPassed: false,
    deployed: false
  })

  const handleToggle = (key) => {
    setChecklist(prev => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="app-container">
      {/* Top Bar */}
      <header className="top-bar">
        <div className="top-bar-left">KodNest Premium</div>
        <div className="top-bar-center">Step 1 / 4</div>
        <div className="top-bar-right">
          <span className="status-badge status-in-progress">In Progress</span>
        </div>
      </header>

      {/* Context Header */}
      <section className="context-header">
        <h1>KodNest Premium Build System</h1>
        <p>A calm, intentional environment for serious B2C product development.</p>
      </section>

      {/* Main Workspace */}
      <main className="main-workspace">
        <div className="primary-content">
          <div className="card">
            <h3>Primary Interaction Workspace</h3>
            <p style={{ marginTop: '16px', marginBottom: '24px' }}>
              This is where the main product interaction happens. The layout is designed to be 
              generous with whitespace, prioritizing clarity over information density.
            </p>
            <div style={{ display: 'flex', gap: '16px' }}>
              <button className="primary-button">Primary Action</button>
              <button className="secondary-button">Secondary Action</button>
            </div>
          </div>

          <div className="card" style={{ marginTop: '24px' }}>
            <h3>Predictable Components</h3>
            <p style={{ marginTop: '16px' }}>
              All components follow the same design language. No bounce, no noise, just 
              functional and aesthetic coherence.
            </p>
          </div>
        </div>

        <aside className="secondary-panel">
          <div className="card">
            <h4 style={{ marginBottom: '8px' }}>Step Explanation</h4>
            <p style={{ fontSize: '14px', marginBottom: '16px' }}>
              Quick guidance for the current step. Calm styling ensures focus remains on the task.
            </p>
            
            <div className="prompt-box">
              {`system {
  "build": "stable",
  "env": "production"
}`}
            </div>

            <div className="panel-actions" style={{ marginTop: '24px' }}>
              <button className="secondary-button" style={{ width: '100%', textAlign: 'center' }}>Copy Prompt</button>
              <button className="primary-button" style={{ width: '100%', textAlign: 'center' }}>Build in Lovable</button>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '8px' }}>
                <button className="secondary-button" style={{ padding: '8px' }}>It Worked</button>
                <button className="secondary-button" style={{ padding: '8px' }}>Error</button>
              </div>
              <button className="secondary-button" style={{ marginTop: '8px' }}>Add Screenshot</button>
            </div>
          </div>
        </aside>
      </main>

      {/* Proof Footer */}
      <footer className="proof-footer">
        <div className="checklist">
          <label className="checklist-item">
            <input 
              type="checkbox" 
              checked={checklist.uiBuilt} 
              onChange={() => handleToggle('uiBuilt')} 
            />
            UI Built
          </label>
          <label className="checklist-item">
            <input 
              type="checkbox" 
              checked={checklist.logicWorking} 
              onChange={() => handleToggle('logicWorking')} 
            />
            Logic Working
          </label>
          <label className="checklist-item">
            <input 
              type="checkbox" 
              checked={checklist.testPassed} 
              onChange={() => handleToggle('testPassed')} 
            />
            Test Passed
          </label>
          <label className="checklist-item">
            <input 
              type="checkbox" 
              checked={checklist.deployed} 
              onChange={() => handleToggle('deployed')} 
            />
            Deployed
          </label>
        </div>
        <div>
          <button className="primary-button" style={{ fontSize: '14px' }}>Submit Proof</button>
        </div>
      </footer>
    </div>
  )
}

export default App
