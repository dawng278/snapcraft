import React from 'react'

export default function GradientPicker({ onChange }) {
  const presets = [
    ['#FF6B6B', '#FFE66D'],
    ['#667EEA', '#764BA2'],
    ['#56AB2F', '#A8E063'],
    ['#0F0C29', '#302B63', '#24243E']
  ]

  return (
    <div style={{marginTop: 12}}>
      <h3>Gradient Presets</h3>
      <div style={{display: 'flex', gap: 8}}>
        {presets.map((colors, i) => (
          <button key={i} onClick={() => onChange(colors)} style={{padding: 8, borderRadius: 6, background: `linear-gradient(90deg, ${colors.join(',')})`, border: 'none', width: 96, height: 40}} />
        ))}
      </div>
    </div>
  )
}
