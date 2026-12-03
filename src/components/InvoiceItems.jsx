import React from 'react'
import { Boxes, Plus, Trash2 } from 'lucide-react'
import SectionTitle from './SectionTitle'
import { money } from '../utils/format'

export default function InvoiceItems({ items, onChange }) {
  const update = (id, field, value) => onChange(items.map(item => item.id === id ? { ...item, [field]: value } : item))
  const add = () => onChange([...items, { id: Date.now(), name: '', quantity: 1, price: 0 }])
  const remove = id => onChange(items.filter(item => item.id !== id))
  return <section className="panel items-panel">
    <SectionTitle icon={Boxes} title="Invoice Items" subtitle="Add the products or services being billed" />
    <div className="table-wrap">
      <table className="editor-table">
        <thead><tr><th>#</th><th>Product / Service</th><th>Qty</th><th>Price (₹)</th><th>Total (₹)</th><th></th></tr></thead>
        <tbody>{items.map((item, index) => <tr key={item.id}>
          <td className="row-number">{index + 1}</td>
          <td><input aria-label="Product or service" value={item.name} onChange={e => update(item.id, 'name', e.target.value)} placeholder="Item name" /></td>
          <td><input aria-label="Quantity" type="number" min="1" step="1" value={item.quantity} onChange={e => update(item.id, 'quantity', Math.max(1, Number(e.target.value)))} /></td>
          <td><input aria-label="Price" type="number" min="0" step="0.01" value={item.price} onChange={e => update(item.id, 'price', Math.max(0, Number(e.target.value)))} /></td>
          <td className="item-total">{money(item.quantity * item.price)}</td>
          <td><button className="icon-button danger" aria-label="Remove item" title="Remove item" onClick={() => remove(item.id)} disabled={items.length === 1}><Trash2 size={16}/></button></td>
        </tr>)}</tbody>
      </table>
    </div>
    <button className="button button-outline add-button" onClick={add}><Plus size={17}/> Add item</button>
  </section>
}