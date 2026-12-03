import React from 'react'
import { Building2 } from 'lucide-react'
import SectionTitle from './SectionTitle'

export default function CompanySettings({ company, onChange }) {
  const update = (field, value) => onChange({ ...company, [field]: value })
  return <details className="panel company-settings">
    <summary><SectionTitle icon={Building2} title="Your Business Details" subtitle="Customize the company information shown on the invoice" /></summary>
    <div className="form-grid settings-grid">
      <label>Business name<input value={company.name} onChange={e => update('name', e.target.value)} /></label>
      <label>Tagline<input value={company.tagline} onChange={e => update('tagline', e.target.value)} /></label>
      <label>Business email<input value={company.email} onChange={e => update('email', e.target.value)} /></label>
      <label>Business phone<input value={company.phone} onChange={e => update('phone', e.target.value)} /></label>
      <label className="full-field">Business address<input value={company.address} onChange={e => update('address', e.target.value)} /></label>
    </div>
  </details>
}