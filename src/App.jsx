import React, { useState } from 'react'
import { invoke } from '@tauri-apps/api/tauri'
import Canvas from './components/Editor/Canvas'
import GradientPicker from './components/Editor/GradientPicker'
import PaddingControl from './components/Editor/PaddingControl'
import ShadowControl from './components/Editor/ShadowControl'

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

      <div style={{display: 'flex', gap: 24, marginTop: 16}}>
        <div style={{flex: 1}}>
          <Canvas />
        </div>
        <div style={{width: 320}}>
          <GradientPicker onChange={(colors) => console.log('pick', colors)} />
          <PaddingControl onChange={(v) => console.log('padding', v)} />
          <ShadowControl onChange={(v) => console.log('shadow', v)} />
        </div>
      </div>
    </div>
  )
}
