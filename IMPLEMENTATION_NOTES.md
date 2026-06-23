# Implementation Notes

## Project Overview

Aplikasi Kasir Toko is a web-based Point of Sale (POS) frontend prototype built with React, Vite, Tailwind CSS, React Router, and localStorage for data persistence. This document records implementation decisions and conflicts resolved during development.

## Technology Stack

| Component | Technology | Version |
|---|---|---|
| Framework | React | 19.x |
| Build Tool | Vite | 8.x |
| Styling | Tailwind CSS | 4.x |
| Routing | React Router | 7.x |
| Icons | Lucide React | Latest |
| Data Persistence | localStorage | Browser API |

## Source of Truth Documents

| SoT | Document | Purpose |
|---|---|---|
| SoT-1 | srs.md | System scope, features, business rules |
| SoT-2 | information_architecture.md | Pages, routes, navigation |
| SoT-3 | design_system.md | Visual style, components |
| SoT-4 | user_flows/*.md | User interactions |
| SoT-5 | data_model.md | Data structures |

## Conflicts and Resolutions

### 1. Keyboard Shortcut: F9 vs Ctrl+B

**Conflict:** UC-002 User Flow (SoT-4) specifies `Ctrl+B` for opening payment dialog. Design System (SoT-3) Section 13 specifies `F9`.

**Decision:** Use **F9** as specified in SoT-3 (Design System). The DS takes precedence for keyboard shortcuts as it defines the interaction patterns for the application. F9 is also more discoverable (visible in button label) and avoids conflict with browser bookmark shortcut.

### 2. User Menu Location

**Conflict:** Sidebar component initially placed user info and logout at the bottom of the sidebar. IA (SoT-2) Section 3.2 specifies "User Menu | Top-Right Dropdown".

**Decision:** Implemented **Top-Right Dropdown** in the Topbar component as specified in SoT-2. The sidebar retains a compact user indicator for context, but the primary logout action is in the top-right dropdown.

### 3. Stock Badge Threshold

**Conflict:** SRS Section 4.4 specifies stock ≤ 5 as warning. IA Section 5 PAGE-003 notes "warna merah jika stok ≤ 5". DS Section 4.3 specifies red for stock=0 and amber for stock 1-5.

**Decision:** Follow **DS Section 4.3** semantic colors:
- Stock = 0: Red (Habis)
- Stock 1-5: Amber (Menipis)
- Stock ≥ 6: Emerald (Aman)

This provides clearer visual distinction between out-of-stock and low-stock items.

### 4. Clear Cart Button

**Conflict:** UC-002 AF-003 describes clearing cart by deleting items one by one. DS Section 11.4 describes a "Kosongkan Keranjang" destructive action with confirmation modal.

**Decision:** Implemented **both approaches**. Individual delete (Trash icon per item) AND "Kosongkan" button with confirmation modal per DS 11.4. This provides flexibility while maintaining the safety confirmation for bulk deletion.

### 5. Transaction Detail View

**Conflict:** UC-005 AF-002 requires clicking a transaction row to view detail. Daily report page initially had no row click interaction.

**Decision:** Added **transaction detail modal** on row click, showing product name, unit price, quantity, and subtotal per item. This fulfills the UC-005 AF-002 requirement.

### 6. Data Model Fields

**Conflict:** UC-004 Step 4 mentions "Kategori" (Category) field. SRS Section 4.1 and data_model.md do not include a category field in the Product object.

**Decision:** Omitted the "Kategori" field from the form. The Product model follows SoT-1 (SRS) and SoT-5 (data_model.md) which define: id, name, price, stock_quantity. No category field exists in the data model.

### 7. Login Form Input Ref

**Conflict:** DS Section 10 specifies "Fokus kursor otomatis berpindah ke field pertama yang mengalami kegagalan validasi". Standard React refs don't automatically chain focus.

**Decision:** Implemented **manual focus chain** using useRef and conditional focus logic. On validation error, focus moves to the first error field. On page load, focus starts on username field.

## Architectural Decisions

### State Management

Used a custom React hook (`useStore`) with useState + useEffect + localStorage instead of a state management library. This keeps the prototype simple while maintaining data persistence across page reloads.

### Routing Structure

Follows IA SoT-2 exactly:
- `/login` - Public (redirects to `/transaksi` if logged in)
- `/transaksi` - Protected (redirects to `/login` if no session)
- `/stok` - Protected
- `/laporan/harian` - Protected
- `/laporan/bulanan` - Protected
- `/redirector` - Session-based redirect
- `*` - 404 page

### Mock Data

Pre-loaded 10 products with varying stock levels (including stock=0) and 2 initial transactions to demonstrate report features immediately after login.

## Out of Scope (per SoT-1)

The following features are explicitly out of scope and were NOT implemented:

- Multi-branch management
- Payment gateway integration
- Promotion/discount system
- Membership system
- Return management
- Backend API / database
- Real authentication (hardcoded credentials for prototype)

## Browser Compatibility

Tested and designed for:
- Google Chrome (latest)
- Mozilla Firefox (latest)
- Microsoft Edge (latest)
- Safari (latest)

## Known Limitations

1. **Print Dialog:** Uses `window.print()` which depends on browser print settings. Some browsers may block popups.
2. **localStorage:** Data persists only in the current browser. Clearing browser data resets the prototype.
3. **Single User:** Only one hardcoded user (kasir01). No multi-user support.
4. **No Offline Mode:** Requires browser to be open. Data is not synced across devices.
