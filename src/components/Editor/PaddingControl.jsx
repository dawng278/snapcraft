import React from 'react'

export default function PaddingControl({ value = 16, onChange }) {
  return (
    <div style={{marginTop: 12}}>
      <label>Padding: </label>
      <input type="range" min="0" max="100" value={value} onChange={e => onChange(Number(e.target.value))} />
      <span style={{marginLeft:8}}>{value}px</span>
    </div>
  )
}
