import React from 'react'
import { Calculator } from 'lucide-react'
import SectionTitle from './SectionTitle'
import { money } from '../utils/format'

export default function TotalsPanel({ items, taxRate, onTaxChange }) {
  const subtotal = items.reduce((sum, item) => sum + Number(item.quantity || 0) * Number(item.price || 0), 0)
  const tax = subtotal * Number(taxRate) / 100
  return <section className="panel totals-panel">
    <SectionTitle icon={Calculator} title="Invoice Summary" subtitle="Tax and totals are calculated automatically" />
    <div className="totals-content">
      <label className="tax-select">GST / Tax rate
        <select value={taxRate} onChange={e => onTaxChange(Number(e.target.value))}>
          {[0, 5, 12, 18, 28].map(rate => <option key={rate} value={rate}>{rate}%</option>)}
        </select>
      </label>
      <div className="summary-lines">
        <div><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
        <div><span>GST ({taxRate}%)</span><strong>{money(tax)}</strong></div>
        <div className="grand-total"><span>Grand Total</span><strong>{money(subtotal + tax)}</strong></div>
      </div>
    </div>
  </section>
}