import React from 'react'

export default function SectionTitle({ icon: Icon, title, subtitle }) {
  return <div className="section-title">
    <div className="section-icon"><Icon size={18} /></div>
    <div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>
  </div>
}