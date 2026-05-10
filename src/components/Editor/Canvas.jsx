import React, { useState } from 'react'
import { invoke } from '@tauri-apps/api/tauri'

export default function Canvas() {
  const [dataUrl, setDataUrl] = useState('')

  async function capture() {
    try {
      const img = await invoke('capture_region')
      setDataUrl(img)
    } catch (e) {
      console.error(e)
      setDataUrl('')
    }
  }

  return (
    <div style={{marginTop: 20}}>
      <h2>Editor (Capture Stub)</h2>
      <button onClick={capture}>Capture (stub)</button>
      {dataUrl && (
        <div style={{marginTop: 12}}>
          <img src={dataUrl} alt="capture" style={{maxWidth: '100%', borderRadius: 8, boxShadow: '0 4px 12px rgba(0,0,0,0.12)'}} />
        </div>
      )}
    </div>
  )
}
