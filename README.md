# Aplikasi Kasir Toko

Web-based Point of Sale (POS) prototype application for a retail store. Built with React, Vite, Tailwind CSS, and localStorage for data persistence.

## Features

- Login authentication (hardcoded credentials for prototype)
- POS terminal with product catalog, search, and cart management
- Payment processing with change calculation
- Receipt printing via browser print dialog
- Product management (add new products)
- Daily sales report with transaction detail view
- Monthly sales report with date filtering
- Responsive design (desktop + mobile)
- Keyboard shortcuts (F2 for POS, F9 for payment)

## Tech Stack

| Component | Technology |
|---|---|
| Framework | React 19 |
| Build Tool | Vite 8 |
| Styling | Tailwind CSS 4 |
| Routing | React Router 7 |
| Icons | Lucide React |
| Data | localStorage |

## Installation

```bash
# Navigate to project directory
cd kasir-app

# Install dependencies
npm install
```

## Running the Application

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The application will be available at `http://localhost:5173` (default Vite port).

## Login Credentials

| Username | Password |
|---|---|
| `kasir01` | `password123` |

## Testing the Prototype

### UC-001: Login
1. Navigate to `/login`
2. Enter username and password
3. Click "Masuk" button
4. Verify redirect to `/transaksi`

### UC-002: Create Sales Transaction
1. On `/transaksi`, browse product catalog or use search
2. Click "Tambah" button to add product to cart
3. Use `+` and `-` buttons to adjust quantity
4. Click "Bayar" button (or press F9)
5. Enter payment amount
6. Click "Bayar Sekarang" to complete

### UC-003: Print Receipt
1. After completing a transaction
2. Click "Cetak Struk" button
3. Browser print dialog will open
4. Select printer or save as PDF

### UC-004: Add New Product
1. Navigate to `/stok`
2. Click "Tambah Barang" button
3. Fill in product name, price, and stock quantity
4. Click "Simpan" to save

### UC-005: View Daily Report
1. Navigate to `/laporan/harian`
2. View KPI cards (Total Pendapatan, Jumlah Transaksi, Rata-rata)
3. Click any transaction row to view detail

### UC-006: View Monthly Report
1. Navigate to `/laporan/bulanan`
2. Select month and year from dropdowns
3. Click "Tampilkan" to filter

## Keyboard Shortcuts

| Key | Action |
|---|---|
| F2 | Focus search in POS terminal |
| F9 | Open payment dialog |

## Reset localStorage

To reset all data and start fresh:

### Option 1: Browser Developer Tools
1. Open Developer Tools (F12)
2. Go to Application tab (Chrome) or Storage tab (Firefox)
3. Click on Local Storage
4. Delete these keys:
   - `kasir_products`
   - `kasir_transactions`
   - `kasir_session`

### Option 2: Browser Console
```javascript
localStorage.removeItem('kasir_products');
localStorage.removeItem('kasir_transactions');
localStorage.removeItem('kasir_session');
location.reload();
```

### Option 3: Clear All Site Data
1. Open Developer Tools (F12)
2. Go to Application tab
3. Click "Clear site data" under Storage

After clearing, the application will reload with default mock data.

## Project Structure

```
kasir-app/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Modal.jsx
│   │   ├── Table.jsx
│   │   ├── Sidebar.jsx
│   │   └── Topbar.jsx
│   ├── pages/             # Page components
│   │   ├── Login.jsx
│   │   ├── Transaction.jsx
│   │   ├── StockManagement.jsx
│   │   ├── DailyReport.jsx
│   │   ├── MonthlyReport.jsx
│   │   ├── NotFound.jsx
│   │   └── Redirector.jsx
│   ├── store/
│   │   └── useStore.js    # State management + localStorage
│   ├── data/
│   │   └── mockProducts.js # Initial mock data
│   └── App.jsx            # Router setup
├── docs/                  # Source of Truth documents
│   ├── srs.md
│   ├── information_architecture.md
│   ├── design_system.md
│   ├── data_model.md
│   └── user_flows/
├── IMPLEMENTATION_NOTES.md
└── README.md
```

## Routes

| Path | Access | Description |
|---|---|---|
| `/login` | Public | Login page |
| `/redirector` | Public | Session-based redirect |
| `/transaksi` | Protected | POS terminal |
| `/stok` | Protected | Product management |
| `/laporan/harian` | Protected | Daily sales report |
| `/laporan/bulanan` | Protected | Monthly sales report |
| `*` | Public | 404 Not Found |

## Out of Scope

The following features are explicitly not included in this prototype:

- Multi-branch management
- Payment gateway integration
- Promotion/discount system
- Membership system
- Return management
- Backend API / database
- Real authentication (hardcoded for prototype)

## Browser Support

- Google Chrome (latest)
- Mozilla Firefox (latest)
- Microsoft Edge (latest)
- Safari (latest)

## License

This is a prototype application built for educational purposes.
