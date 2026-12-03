import React, { useMemo, useState } from 'react'
import { Download, FileText, Sparkles, RotateCcw, Eye, ClipboardList, CheckCircle2, ArrowLeft, ArrowRight, Building2 } from 'lucide-react'
import CustomerForm from './components/CustomerForm'
import InvoiceItems from './components/InvoiceItems'
import TotalsPanel from './components/TotalsPanel'
import InvoicePreview from './components/InvoicePreview'
import CompanySettings from './components/CompanySettings'
import { initialInvoice } from './data/initialInvoice'
import { money } from './utils/format'
import { jsPDF } from 'jspdf'

const steps = [
  { title: 'Invoice Details', subtitle: 'Enter billing and item information', icon: ClipboardList },
  { title: 'Preview Invoice', subtitle: 'Review your invoice before generating', icon: Eye },
  { title: 'Generate PDF', subtitle: 'Your invoice is ready to download', icon: Download }
]

export default function App() {
  const [invoice, setInvoice] = useState(() => structuredClone(initialInvoice))
  const [step, setStep] = useState(0)
  const [downloaded, setDownloaded] = useState(false)

  // jsPDF's built-in Helvetica font does not reliably render the ₹ glyph.
  // Use an unambiguous INR prefix in the exported PDF to prevent broken symbols.
  const pdfMoney = (value) => `INR ${new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Number(value) || 0)}`
  const pdfDate = (value) => value ? new Date(`${value}T00:00:00`).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'

  const totals = useMemo(() => {
    const subtotal = invoice.items.reduce((sum, item) => sum + Number(item.quantity || 0) * Number(item.price || 0), 0)
    const tax = subtotal * Number(invoice.taxRate) / 100
    return { subtotal, tax, total: subtotal + tax }
  }, [invoice.items, invoice.taxRate])

  const update = (field, value) => setInvoice(prev => ({ ...prev, [field]: value }))
  const updateNested = (field, value) => setInvoice(prev => ({ ...prev, [field]: value }))

  const validate = () => {
    if (!invoice.customer.name.trim() || !invoice.customer.email.trim() || !invoice.customer.phone.trim()) {
      window.alert('Please fill in the customer name, email and phone number.')
      return false
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(invoice.customer.email)) {
      window.alert('Please enter a valid customer email address.')
      return false
    }
    if (!invoice.items.length || invoice.items.some(item => !item.name.trim())) {
      window.alert('Please enter a name for every invoice item.')
      return false
    }
    return true
  }

  const downloadPDF = () => {
    if (!validate()) { setStep(0); return }
    const doc = new jsPDF({ unit: 'mm', format: 'a4' })
    const blue = [18, 60, 120], left = 15, right = 195
    doc.setFillColor(...blue); doc.rect(0, 0, 210, 9, 'F')
    doc.setTextColor(...blue); doc.setFont('helvetica', 'bold'); doc.setFontSize(21)
    doc.text(invoice.company.name || 'Your Company', left, 25)
    doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.setTextColor(90)
    doc.text(invoice.company.tagline || '', left, 31)
    doc.setFontSize(8); doc.setTextColor(105)
    const companyContact = [invoice.company.email, invoice.company.phone, invoice.company.address].filter(Boolean).join('  |  ')
    if (companyContact) doc.text(doc.splitTextToSize(companyContact, 115)[0], left, 36)
    doc.setFont('helvetica', 'bold'); doc.setFontSize(25); doc.setTextColor(...blue)
    doc.text('INVOICE', right, 24, { align: 'right' })
    doc.setFontSize(10); doc.setTextColor(30); doc.text(`#${invoice.invoiceNumber || 'DRAFT'}`, right, 31, { align: 'right' })
    doc.setDrawColor(190, 205, 225); doc.line(left, 43, right, 43)
    doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.text('BILL TO', left, 54)
    doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.text(invoice.customer.name, left, 61)
    doc.setFont('helvetica', 'normal'); doc.setFontSize(9)
    const customerLines = [invoice.customer.email, invoice.customer.phone, ...doc.splitTextToSize(invoice.customer.address || '', 85)].filter(Boolean)
    doc.text(customerLines, left, 68)
    doc.setFont('helvetica', 'bold'); doc.setFontSize(9); doc.text('Invoice Date', 128, 55); doc.text('Due Date', 128, 63); doc.text('Status', 128, 71)
    doc.setFont('helvetica', 'normal'); doc.text(pdfDate(invoice.invoiceDate), right, 55, { align: 'right' }); doc.text(pdfDate(invoice.dueDate), right, 63, { align: 'right' }); doc.text('Pending', right, 71, { align: 'right' })
    let y = 94
    doc.setFillColor(...blue); doc.roundedRect(left, y, 180, 10, 1.5, 1.5, 'F')
    doc.setTextColor(255); doc.setFont('helvetica', 'bold'); doc.setFontSize(9)
    doc.text('#', 19, y + 6.5); doc.text('Product / Service', 31, y + 6.5); doc.text('Qty', 112, y + 6.5, { align: 'center' }); doc.text('Price (INR)', 151, y + 6.5, { align: 'right' }); doc.text('Amount (INR)', 190, y + 6.5, { align: 'right' })
    y += 10
    invoice.items.forEach((item, index) => {
      if (y > 255) { doc.addPage(); y = 20 }
      doc.setFillColor(index % 2 ? 248 : 240, index % 2 ? 250 : 245, 253); doc.rect(left, y, 180, 10, 'F')
      doc.setTextColor(35); doc.setFont('helvetica', 'normal')
      doc.text(String(index + 1), 19, y + 6.5); doc.text(doc.splitTextToSize(item.name, 82)[0] || '—', 31, y + 6.5)
      doc.text(String(item.quantity), 112, y + 6.5, { align: 'center' }); doc.text(pdfMoney(item.price), 151, y + 6.5, { align: 'right' }); doc.text(pdfMoney(item.quantity * item.price), 190, y + 6.5, { align: 'right' })
      y += 10
    })
    y += 12
    const line = (label, value, bold = false) => { doc.setFont('helvetica', bold ? 'bold' : 'normal'); doc.setFontSize(bold ? 10 : 9); doc.setTextColor(35); doc.text(label, 125, y); doc.text(value, right, y, { align: 'right' }); y += bold ? 11 : 8 }
    line('Subtotal', pdfMoney(totals.subtotal)); line(`GST (${invoice.taxRate}%)`, pdfMoney(totals.tax))
    doc.setFillColor(226, 237, 253); doc.roundedRect(120, y - 6, 75, 14, 1.5, 1.5, 'F'); line('Grand Total', pdfMoney(totals.total), true)
    y = Math.min(Math.max(y + 15, 245), 275)
    doc.setTextColor(65); doc.setFont('helvetica', 'italic'); doc.setFontSize(10); doc.text(invoice.notes || 'Thank you for your business!', left, y)
    doc.setFillColor(...blue); doc.rect(0, 287, 210, 10, 'F')
    doc.save(`${(invoice.invoiceNumber || 'invoice').replace(/[^a-z0-9-_]/gi, '_')}.pdf`)
    setDownloaded(true)
  }

  const next = () => {
    if (step === 0 && !validate()) return
    setDownloaded(false)
    setStep(current => Math.min(2, current + 1))
  }
  const back = () => { setDownloaded(false); setStep(current => Math.max(0, current - 1)) }
  const reset = () => {
    if (window.confirm('Reset this invoice and restore the sample details?')) {
      setInvoice(structuredClone(initialInvoice)); setStep(0); setDownloaded(false)
    }
  }

  return <div className="app-shell">
    <header className="topbar"><div className="topbar-inner">
      <div className="header-brand"><div className="header-icon"><FileText size={32}/></div><div><h1>Invoice Studio</h1><p>Create professional invoices in seconds</p></div></div>
      <button className="button download-button" onClick={() => { setStep(2); setDownloaded(false) }}><Download size={18}/> Download PDF</button>
    </div></header>
    <main className="page-container">
      <div className="page-intro"><div><span className="overline">WORKSPACE / BILLING</span><h2>{steps[step].title}</h2><p>{steps[step].subtitle}</p></div>
        <button className="button button-light" onClick={reset}><RotateCcw size={16}/> Reset</button>
      </div>
      <nav className="stepper" aria-label="Invoice creation steps">
        {steps.map((item, index) => { const Icon = item.icon; return <div className={`stepper-item ${step === index ? 'active' : ''} ${step > index ? 'completed' : ''}`} key={item.title}>
          <div className="stepper-icon">{step > index ? <CheckCircle2 size={18}/> : <Icon size={18}/>}</div>
          <div className="stepper-copy"><strong>{item.title}</strong><span>{index === 0 ? 'Add details' : index === 1 ? 'Review invoice' : 'Download PDF'}</span></div>
        </div> })}
      </nav>

      {step === 0 && <div className="form-workspace">
        <div className="editor-column">
          <CustomerForm customer={invoice.customer} onChange={value => updateNested('customer', value)} />
          <InvoiceItems items={invoice.items} onChange={value => update('items', value)} />
          <div className="panel invoice-meta-form">
            <div className="section-title"><div className="section-icon"><ClipboardList size={18}/></div><div><h2>Invoice Information</h2><p>Set your invoice number, dates and note</p></div></div>
            <div className="form-grid">
              <label>Invoice number<input value={invoice.invoiceNumber} onChange={e => update('invoiceNumber', e.target.value)} /></label>
              <label>Invoice date<input type="date" value={invoice.invoiceDate} onChange={e => update('invoiceDate', e.target.value)} /></label>
              <label>Due date<input type="date" value={invoice.dueDate} onChange={e => update('dueDate', e.target.value)} /></label>
              <label>Invoice note<input value={invoice.notes} onChange={e => update('notes', e.target.value)} placeholder="Thank you for your business!" /></label>
            </div>
          </div>
          <TotalsPanel items={invoice.items} taxRate={invoice.taxRate} onTaxChange={value => update('taxRate', value)} />
          <CompanySettings company={invoice.company} onChange={value => updateNested('company', value)} />
        </div>
        <aside className="form-side-note"><div className="side-note-icon"><Building2 size={20}/></div><h3>Make it yours</h3><p>Update your business name, contact information and tagline in the business details section. Your changes will appear in the invoice preview.</p><div className="side-note-total"><span>Current invoice total</span><strong>{money(totals.total)}</strong></div></aside>
      </div>}

      {step === 1 && <div className="review-workspace">
        <div className="review-banner"><div><strong>Review your invoice</strong><p>Check the details below. You can go back and make changes at any time.</p></div><span className="live-indicator"><i/> Preview ready</span></div>
        <InvoicePreview invoice={invoice} totals={totals}/>
        <div className="review-summary"><div><span>Items</span><strong>{invoice.items.length}</strong></div><div><span>GST rate</span><strong>{invoice.taxRate}%</strong></div><div><span>Grand total</span><strong>{money(totals.total)}</strong></div></div>
      </div>}

      {step === 2 && <div className="finish-workspace">
        <div className="finish-card">
          <div className="finish-icon"><FileText size={31}/></div>
          <span className="overline">FINAL STEP</span>
          <h2>Your invoice is ready</h2>
          <p>Your invoice has been prepared. Download the PDF to save it or share it with your customer.</p>
          <div className="finish-details"><div><span>Invoice number</span><strong>#{invoice.invoiceNumber || 'DRAFT'}</strong></div><div><span>Bill to</span><strong>{invoice.customer.name}</strong></div><div><span>Invoice total</span><strong>{money(totals.total)}</strong></div></div>
          <button className="button generate-button finish-download" onClick={downloadPDF}><Download size={18}/> Download Invoice PDF</button>
          {downloaded && <div className="download-success"><CheckCircle2 size={17}/> Your PDF download has started successfully.</div>}
          <button className="text-button" onClick={() => { setStep(1); setDownloaded(false) }}><Eye size={15}/> View invoice preview</button>
        </div>
      </div>}

      <div className="wizard-actions">
        {step > 0 ? <button className="button button-light" onClick={back}><ArrowLeft size={16}/> Back</button> : <span className="helper-text">All fields update your invoice automatically.</span>}
        {step < 2 && <button className="button next-button" onClick={next}>{step === 0 ? 'Preview Invoice' : 'Continue to Generate'} <ArrowRight size={17}/></button>}
        {step === 2 && <button className="button button-light" onClick={reset}><RotateCcw size={16}/> Create another invoice</button>}
      </div>
      <footer className="app-footer"><span>© {new Date().getFullYear()} Invoice Studio</span><span>Simple billing. Professional results.</span></footer>
    </main>
  </div>
}
