import React, { useState } from 'react'
import { invoke } from '@tauri-apps/api/tauri'
import { writeText } from '@tauri-apps/api/clipboard'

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

  async function exportToFile() {
    if (!dataUrl) return
    try {
      const path = await invoke('save_temp_png', { dataUrl })
      // copy path to clipboard for convenience
      await writeText(path)
      alert(`Saved to ${path} and copied path to clipboard`)
    } catch (e) {
      console.error(e)
      alert('Export failed')
    }
  }

  return (
    <div style={{marginTop: 20}}>
      <h2>Editor (Capture Stub)</h2>
      <button onClick={capture}>Capture (stub)</button>
      {dataUrl && (
        <div style={{marginTop: 12}}>
          <img src={dataUrl} alt="capture" style={{maxWidth: '100%', borderRadius: 8, boxShadow: '0 4px 12px rgba(0,0,0,0.12)'}} />
          <div style={{marginTop: 8}}>
            <button onClick={exportToFile}>Export → Save & copy path</button>
          </div>
        </div>
      )}
    </div>
  )
}
