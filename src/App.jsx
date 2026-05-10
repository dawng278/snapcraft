import React, { useState } from 'react'
import { invoke } from '@tauri-apps/api/tauri'
import Canvas from './components/Editor/Canvas'

export default function App() {
  const [greeting, setGreeting] = useState('')

  async function callGreet() {
    const name = 'Developer'
    try {
      const msg = await invoke('greet', { name })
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

      <Canvas />
    </div>
  )
}
