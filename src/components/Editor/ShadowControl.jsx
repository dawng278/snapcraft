import React from 'react'

export default function ShadowControl({ onChange, value = 4 }) {
  return (
    <div style={{marginTop: 12}}>
      <label>Shadow blur: </label>
      <input type="range" min="0" max="40" value={value} onChange={e => onChange(Number(e.target.value))} />
      <span style={{marginLeft:8}}>{value}px</span>
    </div>
  )
}
