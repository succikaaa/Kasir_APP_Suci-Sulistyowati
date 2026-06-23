import { useState, useEffect, useCallback } from 'react';
import { initialProducts, initialTransactions } from '../data/mockProducts';

const STORAGE_KEYS = {
  PRODUCTS: 'kasir_products',
  TRANSACTIONS: 'kasir_transactions',
  SESSION: 'kasir_session',
};

function loadFromStorage(key, defaultValue) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function saveToStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function useStore() {
  const [products, setProducts] = useState(() =>
    loadFromStorage(STORAGE_KEYS.PRODUCTS, initialProducts)
  );
  const [transactions, setTransactions] = useState(() =>
    loadFromStorage(STORAGE_KEYS.TRANSACTIONS, initialTransactions)
  );
  const [session, setSession] = useState(() =>
    loadFromStorage(STORAGE_KEYS.SESSION, null)
  );

  useEffect(() => { saveToStorage(STORAGE_KEYS.PRODUCTS, products); }, [products]);
  useEffect(() => { saveToStorage(STORAGE_KEYS.TRANSACTIONS, transactions); }, [transactions]);
  useEffect(() => { saveToStorage(STORAGE_KEYS.SESSION, session); }, [session]);

  const login = useCallback((username, password) => {
    if (username === 'kasir01' && password === 'password123') {
      const user = { id: 1, username: 'kasir01', full_name: 'Kasir Utama', role: 'kasir' };
      setSession(user);
      return { success: true, user };
    }
    return { success: false, message: 'Username atau password salah' };
  }, []);

  const logout = useCallback(() => {
    setSession(null);
  }, []);

  const addProduct = useCallback((productData) => {
    const exists = products.some(p => p.name.toLowerCase() === productData.name.toLowerCase());
    if (exists) return { success: false, message: 'Nama produk sudah ada' };
    if (productData.price < 0) return { success: false, message: 'Harga jual tidak boleh bernilai negatif' };
    if (productData.stock_quantity < 0) return { success: false, message: 'Kuantitas stok tidak boleh bernilai negatif' };

    const newProduct = {
      ...productData,
      id: Date.now(),
      created_at: new Date().toISOString(),
    };
    setProducts(prev => [...prev, newProduct]);
    return { success: true };
  }, [products]);

  const completeTransaction = useCallback((cartItems, amountPaid) => {
    const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const changeAmount = amountPaid - totalAmount;

    const newTransaction = {
      id: Date.now(),
      user_id: session?.id || 1,
      total_amount: totalAmount,
      amount_paid: amountPaid,
      change_amount: changeAmount,
      transaction_date: new Date().toISOString(),
      status: 'completed',
      items: cartItems.map(item => ({
        product_id: item.id,
        name: item.name,
        quantity: item.quantity,
        unit_price: item.price,
        subtotal: item.price * item.quantity,
      })),
    };

    setTransactions(prev => [...prev, newTransaction]);

    setProducts(prev =>
      prev.map(product => {
        const cartItem = cartItems.find(ci => ci.id === product.id);
        if (cartItem) {
          return { ...product, stock_quantity: product.stock_quantity - cartItem.quantity };
        }
        return product;
      })
    );

    return newTransaction;
  }, [session]);

  const getDailyReport = useCallback(() => {
    const today = new Date().toDateString();
    const dailyTransactions = transactions.filter(t =>
      new Date(t.transaction_date).toDateString() === today
    );
    const totalRevenue = dailyTransactions.reduce((sum, t) => sum + t.total_amount, 0);
    return {
      totalRevenue,
      totalTransactions: dailyTransactions.length,
      averageTransaction: dailyTransactions.length > 0 ? totalRevenue / dailyTransactions.length : 0,
      transactions: dailyTransactions,
    };
  }, [transactions]);

  const getMonthlyReport = useCallback((month, year) => {
    const monthlyTransactions = transactions.filter(t => {
      const d = new Date(t.transaction_date);
      return d.getMonth() === month && d.getFullYear() === year;
    });
    const totalRevenue = monthlyTransactions.reduce((sum, t) => sum + t.total_amount, 0);
    const totalItemsSold = monthlyTransactions.reduce(
      (sum, t) => sum + t.items.reduce((s, i) => s + i.quantity, 0), 0
    );
    return {
      totalRevenue,
      totalTransactions: monthlyTransactions.length,
      averageMonthly: totalRevenue,
      totalItemsSold,
      transactions: monthlyTransactions,
    };
  }, [transactions]);

  return {
    products,
    transactions,
    session,
    login,
    logout,
    addProduct,
    completeTransaction,
    getDailyReport,
    getMonthlyReport,
  };
}
