# Invoice Studio — React Invoice Generator

A responsive invoice generator built with React, Vite, Lucide icons and jsPDF. No login or backend is required.

## Features
- Customer name, email, phone and billing address
- Add, edit and remove invoice line items
- Automatic line totals, subtotal, GST and grand total
- GST rates: 0%, 5%, 12%, 18% and 28%
- Three-step workflow: Invoice Details → Preview Invoice → Generate PDF
- Live A4-style invoice preview
- Editable business branding, invoice number, invoice date, due date and note
- Download a clean PDF invoice
- Responsive desktop, tablet and mobile layouts
- Basic validation before PDF export

## Requirements
- Node.js 18 or newer
- npm

## Run locally
1. Extract the ZIP.
2. Open the extracted `invoice-generator` folder in VS Code.
3. Open the terminal in that folder.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL shown by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```
The production files are generated in the `dist` folder. Deploy the project to Vercel by importing its GitHub repository; use the default Vite settings:
- Build command: `npm run build`
- Output directory: `dist`

## Customize
- Edit sample data in `src/data/initialInvoice.js`.
- Update company details directly in the app under **Your Business Details**.
- Main page composition: `src/App.jsx`.
- Styles and responsive breakpoints: `src/styles.css`.

## Notes
- PDF files are generated in the browser with jsPDF; no server or API key is needed.
- The sample customer and line items use fictional Nexolabs / Aarav Mehta demo data and are editable.
- This project intentionally has no login page.
