export const initialProducts = [
  { id: 1, name: "Indomie Goreng", price: 3500, stock_quantity: 50, created_at: "2026-06-01T08:00:00Z" },
  { id: 2, name: "Indomie Rebus", price: 3500, stock_quantity: 40, created_at: "2026-06-01T08:00:00Z" },
  { id: 3, name: "Kopi Susu", price: 15000, stock_quantity: 25, created_at: "2026-06-01T08:00:00Z" },
  { id: 4, name: "Teh Botol Sosro", price: 5000, stock_quantity: 30, created_at: "2026-06-01T08:00:00Z" },
  { id: 5, name: "Aqua 600ml", price: 4000, stock_quantity: 0, created_at: "2026-06-01T08:00:00Z" },
  { id: 6, name: "Roti Bakar Coklat", price: 12000, stock_quantity: 15, created_at: "2026-06-01T08:00:00Z" },
  { id: 7, name: "Nasi Goreng Spesial", price: 18000, stock_quantity: 20, created_at: "2026-06-01T08:00:00Z" },
  { id: 8, name: "Mie Ayam Bakso", price: 16000, stock_quantity: 3, created_at: "2026-06-01T08:00:00Z" },
  { id: 9, name: "Es Teh Manis", price: 5000, stock_quantity: 35, created_at: "2026-06-01T08:00:00Z" },
  { id: 10, name: "Kerupuk Udang", price: 2000, stock_quantity: 0, created_at: "2026-06-01T08:00:00Z" },
];

export const initialTransactions = [
  {
    id: 1001,
    user_id: 1,
    total_amount: 42000,
    amount_paid: 50000,
    change_amount: 8000,
    transaction_date: new Date().toISOString(),
    status: "completed",
    items: [
      { product_id: 1, name: "Indomie Goreng", quantity: 3, unit_price: 3500, subtotal: 10500 },
      { product_id: 3, name: "Kopi Susu", quantity: 2, unit_price: 15000, subtotal: 30000 },
      { product_id: 9, name: "Es Teh Manis", quantity: 1, unit_price: 5000, subtotal: 5000 },
    ],
  },
  {
    id: 1002,
    user_id: 1,
    total_amount: 33000,
    amount_paid: 35000,
    change_amount: 2000,
    transaction_date: new Date().toISOString(),
    status: "completed",
    items: [
      { product_id: 4, name: "Teh Botol Sosro", quantity: 3, unit_price: 5000, subtotal: 15000 },
      { product_id: 6, name: "Roti Bakar Coklat", quantity: 1, unit_price: 12000, subtotal: 12000 },
      { product_id: 9, name: "Es Teh Manis", quantity: 1, unit_price: 5000, subtotal: 5000 },
    ],
  },
];
