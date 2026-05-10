import React, { useState } from 'react'

export default function App() {
  const [greeting, setGreeting] = useState('')

  async function callGreet() {
    // In Tauri, use @tauri-apps/api/invoke; this is a placeholder.
    try {
      // If running in Tauri, the invoke API will be available.
      // This is a soft-demo; when running with Tauri, replace with:
      // import { invoke } from '@tauri-apps/api/tauri'
      // const msg = await invoke('greet', { name: 'Developer' })
      const msg = 'Hello, Developer! (demo)'
      setGreeting(msg)
    } catch (e) {
      setGreeting('Error calling backend')
    }
  }

  return (
    <div style={{fontFamily: 'sans-serif', padding: 24}}>
      <h1>SnapCraft — MVP</h1>
      <p>Welcome. This is a minimal scaffold (Tauri + React).</p>
      <button onClick={callGreet}>Call backend demo</button>
      {greeting && <p><strong>{greeting}</strong></p>}
    </div>
  )
}
