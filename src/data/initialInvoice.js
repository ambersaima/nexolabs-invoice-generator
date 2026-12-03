export const initialInvoice = {
  company: {
    name: 'Nexolabs',
    tagline: 'Design • Strategy • Digital Growth',
    email: 'contact@nexolabs.in',
    phone: '+91 91234 56780',
    address: 'Tech Park, Hyderabad, Telangana, India'
  },
  customer: {
    name: 'Aarav Mehta',
    email: 'aarav.mehta@example.com',
    phone: '+91 99887 66554',
    address: '42 Green Avenue, Baner, Pune, Maharashtra, India'
  },
  invoiceNumber: 'NXL-2026-014',
  invoiceDate: new Date().toISOString().slice(0, 10),
  dueDate: new Date(Date.now() + 15 * 86400000).toISOString().slice(0, 10),
  taxRate: 18,
  notes: 'Thank you for choosing Nexolabs. We appreciate your business!',
  items: [
    { id: 101, name: 'Brand Identity Package', quantity: 1, price: 12500 },
    { id: 102, name: 'SEO Setup & Audit', quantity: 1, price: 6500 },
    { id: 103, name: 'Social Media Creatives', quantity: 8, price: 750 }
  ]
}