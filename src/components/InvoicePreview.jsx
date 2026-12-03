import React from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import { displayDate, money } from '../utils/format'

export default function InvoicePreview({ invoice, totals }) {
  const { company, customer, items, invoiceNumber, invoiceDate, dueDate, taxRate, notes } = invoice
  return <article className="invoice-paper" id="invoice-preview">
    <div className="invoice-top">
      <div className="brand-block">
        <div className="brand-mark">N</div>
        <div><h2>{company.name || 'Your Company'}</h2><p>{company.tagline}</p></div>
      </div>
      <div className="invoice-heading"><h1>INVOICE</h1><strong>#{invoiceNumber || 'DRAFT'}</strong></div>
    </div>
    <div className="paper-rule" />
    <div className="invoice-meta">
      <div className="bill-to">
        <span className="eyebrow">BILL TO</span>
        <h3>{customer.name || 'Customer name'}</h3>
        {customer.email && <p><Mail size={14}/>{customer.email}</p>}
        {customer.phone && <p><Phone size={14}/>{customer.phone}</p>}
        {customer.address && <p className="address-line"><MapPin size={14}/><span>{customer.address}</span></p>}
      </div>
      <div className="date-list">
        <div><span>Invoice Date</span><strong>{displayDate(invoiceDate)}</strong></div>
        <div><span>Due Date</span><strong>{displayDate(dueDate)}</strong></div>
        <div><span>Status</span><strong className="status-pill">Pending</strong></div>
      </div>
    </div>
    <div className="preview-table-wrap">
      <table className="preview-table">
        <thead><tr><th>#</th><th>Product / Service</th><th>Quantity</th><th>Price (₹)</th><th>Total (₹)</th></tr></thead>
        <tbody>{items.map((item, index) => <tr key={item.id}>
          <td>{index + 1}</td><td>{item.name || '—'}</td><td>{item.quantity}</td><td>{money(item.price)}</td><td>{money(item.quantity * item.price)}</td>
        </tr>)}</tbody>
      </table>
    </div>
    <div className="preview-bottom">
      <div className="thank-you"><em>{notes || 'Thank you for your business!'}</em><span>For {company.name || 'Your Company'}</span></div>
      <div className="preview-totals">
        <div><span>Subtotal</span><strong>{money(totals.subtotal)}</strong></div>
        <div><span>GST ({taxRate}%)</span><strong>{money(totals.tax)}</strong></div>
        <div className="preview-grand"><span>Grand Total</span><strong>{money(totals.total)}</strong></div>
      </div>
    </div>
    <div className="paper-footer"><span>{company.email}</span><span>{company.phone}</span></div>
  </article>
}