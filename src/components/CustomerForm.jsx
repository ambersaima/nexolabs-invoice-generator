import React from 'react'
import { UserRound } from 'lucide-react'
import SectionTitle from './SectionTitle'

export default function CustomerForm({ customer, onChange }) {
  const update = (field, value) => onChange({ ...customer, [field]: value })
  return <section className="panel">
    <SectionTitle icon={UserRound} title="Customer Details" subtitle="Who are you billing?" />
    <div className="form-grid">
      <label>Customer name <em>*</em><input value={customer.name} onChange={e => update('name', e.target.value)} placeholder="e.g. Rahul Sharma" /></label>
      <label>Email address <em>*</em><input type="email" value={customer.email} onChange={e => update('email', e.target.value)} placeholder="name@example.com" /></label>
      <label>Phone number <em>*</em><input value={customer.phone} onChange={e => update('phone', e.target.value)} placeholder="+91 98765 43210" /></label>
      <label>Billing address<textarea rows="2" value={customer.address} onChange={e => update('address', e.target.value)} placeholder="Street, city, state, country" /></label>
    </div>
  </section>
}