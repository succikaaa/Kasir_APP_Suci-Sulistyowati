import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { Search, Plus, Minus, Trash2, ShoppingCart, PackageOpen } from 'lucide-react';
import { useStore } from '../store/useStore';
import Button from '../components/Button';
import Input from '../components/Input';
import Modal from '../components/Modal';

export default function Transaction() {
  const { products, completeTransaction } = useStore();
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState('');
  const [showPayment, setShowPayment] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [lastTransaction, setLastTransaction] = useState(null);
  const [amountPaid, setAmountPaid] = useState('');
  const [paymentError, setPaymentError] = useState('');
  const [stockWarning, setStockWarning] = useState('');
  const searchRef = useRef(null);
  const amountPaidRef = useRef(null);

  const filteredProducts = useMemo(() => {
    if (!search.trim()) return products;
    return products.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  const cartTotal = useMemo(() =>
    cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const cartItemCount = useMemo(() =>
    cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'F2') {
        e.preventDefault();
        searchRef.current?.focus();
      }
      if (e.key === 'F9') {
        e.preventDefault();
        if (cart.length > 0) {
          setPaymentError('');
          setAmountPaid('');
          setShowPayment(true);
        }
      }
      if (e.key === 'Enter' && showPayment) {
        e.preventDefault();
        handlePayment();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [cart.length, showPayment, amountPaid, cartTotal]);

  useEffect(() => {
    if (showPayment && amountPaidRef.current) {
      amountPaidRef.current.focus();
    }
  }, [showPayment]);

  const addToCart = useCallback((product) => {
    if (product.stock_quantity <= 0) {
      setStockWarning(`Stok ${product.name} habis`);
      setTimeout(() => setStockWarning(''), 3000);
      return;
    }
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        if (existing.quantity >= product.stock_quantity) {
          setStockWarning(`Stok ${product.name} tidak cukup`);
          setTimeout(() => setStockWarning(''), 3000);
          return prev;
        }
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }, []);

  const updateQuantity = useCallback((productId, delta) => {
    setCart(prev => {
      const item = prev.find(i => i.id === productId);
      if (!item) return prev;
      const product = products.find(p => p.id === productId);

      if (delta > 0 && product && item.quantity >= product.stock_quantity) {
        setStockWarning(`Stok ${item.name} tidak cukup`);
        setTimeout(() => setStockWarning(''), 3000);
        return prev;
      }

      const newQuantity = item.quantity + delta;
      if (newQuantity < 1) {
        return prev.filter(i => i.id !== productId);
      }
      return prev.map(i =>
        i.id === productId ? { ...i, quantity: newQuantity } : i
      );
    });
  }, [products]);

  const removeItem = useCallback((productId) => {
    setCart(prev => prev.filter(i => i.id !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setShowClearConfirm(false);
  }, []);

  const handlePayment = useCallback(() => {
    const paid = parseFloat(amountPaid);
    if (isNaN(paid) || paid < cartTotal) {
      setPaymentError('Jumlah bayar harus lebih dari atau sama dengan total');
      return;
    }
    const transaction = completeTransaction(cart, paid);
    setLastTransaction(transaction);
    setShowPayment(false);
    setShowReceipt(true);
    setCart([]);
    setAmountPaid('');
    setPaymentError('');
  }, [amountPaid, cartTotal, cart, completeTransaction]);

  const handlePrint = () => {
    window.print();
  };

  const formatRupiah = (num) => `Rp${num.toLocaleString('id-ID')}`;

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-64px)]">
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="p-4 lg:p-6 border-b border-slate-200 bg-white">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl lg:text-2xl font-bold text-slate-900">Transaksi</h1>
            <span className="text-sm text-slate-500">{cartItemCount} item di keranjang</span>
          </div>
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              ref={searchRef}
              type="text"
              placeholder="Cari produk... (F2)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500"
            />
          </div>
        </div>

        {stockWarning && (
          <div className="mx-4 lg:mx-6 mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg text-sm text-amber-700">
            {stockWarning}
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-4 lg:p-6">
          {filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-slate-500">
              <PackageOpen size={48} className="mb-4 text-slate-300" />
              <p className="text-sm font-medium">Produk tidak ditemukan.</p>
              <p className="text-xs text-slate-400 mt-1 text-center max-w-xs">
                Pastikan ejaan nama barang sudah benar atau daftarkan produk baru di menu Kelola Stok.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-3 lg:gap-4">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className={`bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden transition-all hover:shadow-md ${
                    product.stock_quantity <= 0 ? 'opacity-50' : 'hover:border-emerald-300'
                  }`}
                >
                  <div className="h-20 lg:h-24 bg-slate-100 flex items-center justify-center">
                    <span className="text-2xl lg:text-3xl font-bold text-slate-300">
                      {product.name.charAt(0)}
                    </span>
                  </div>
                  <div className="p-3">
                    <h3 className="text-sm font-semibold text-slate-900 truncate">{product.name}</h3>
                    <p className="text-sm lg:text-base font-bold text-emerald-600 mt-1">{formatRupiah(product.price)}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        product.stock_quantity <= 0
                          ? 'bg-red-100 text-red-700'
                          : product.stock_quantity <= 5
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-emerald-100 text-emerald-700'
                      }`}>
                        Stok: {product.stock_quantity}
                      </span>
                    </div>
                    <button
                      onClick={() => addToCart(product)}
                      disabled={product.stock_quantity <= 0}
                      className={`w-full mt-3 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                        product.stock_quantity <= 0
                          ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                          : 'bg-emerald-600 text-white hover:bg-emerald-700 active:bg-emerald-800'
                      }`}
                    >
                      <Plus size={14} />
                      {product.stock_quantity <= 0 ? 'Habis' : 'Tambah'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="w-full lg:w-96 bg-white border-t lg:border-t-0 lg:border-l border-slate-200 shadow-md flex flex-col lg:h-auto h-[40vh]">
        <div className="p-4 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingCart size={20} className="text-emerald-600" />
              <h2 className="text-lg font-semibold text-slate-900">Keranjang Belanja</h2>
            </div>
            {cart.length > 0 && (
              <button
                onClick={() => setShowClearConfirm(true)}
                className="text-xs text-red-500 hover:text-red-700 font-medium flex items-center gap-1 transition-colors"
              >
                <Trash2 size={14} />
                Kosongkan
              </button>
            )}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-500">
              <ShoppingCart size={48} className="mb-4 text-slate-300" />
              <p className="text-sm">Keranjang kosong</p>
              <p className="text-xs text-slate-400 mt-1">Klik "Tambah" pada produk untuk memulai</p>
            </div>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => (
                <div key={item.id} className="bg-slate-50 rounded-lg p-3">
                  <div className="flex justify-between items-start">
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-slate-900 truncate">{item.name}</h4>
                      <p className="text-xs text-slate-500">{formatRupiah(item.price)} / pcs</p>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-red-400 hover:text-red-600 ml-2 p-1"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-7 h-7 rounded-md bg-slate-200 hover:bg-slate-300 flex items-center justify-center transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-7 h-7 rounded-md bg-emerald-100 hover:bg-emerald-200 text-emerald-700 flex items-center justify-center transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <span className="text-sm font-semibold text-slate-900">
                      {formatRupiah(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-4 border-t border-slate-200 bg-slate-50">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm text-slate-600">Total Tagihan</span>
            <span className="text-xl font-bold text-emerald-600">{formatRupiah(cartTotal)}</span>
          </div>
          <Button
            onClick={() => {
              setPaymentError('');
              setAmountPaid('');
              setShowPayment(true);
            }}
            disabled={cart.length === 0}
            className="w-full"
          >
            Bayar & Cetak Struk (F9)
          </Button>
        </div>
      </div>

      <Modal
        isOpen={showPayment}
        onClose={() => setShowPayment(false)}
        title="Pembayaran"
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowPayment(false)}>
              Batal
            </Button>
            <Button onClick={handlePayment}>
              Konfirmasi & Cetak Struk
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="bg-slate-50 rounded-lg p-4">
            <p className="text-sm text-slate-600">Total yang harus dibayar</p>
            <p className="text-2xl font-bold text-emerald-600">{formatRupiah(cartTotal)}</p>
          </div>
          <Input
            label="Jumlah Bayar"
            type="number"
            placeholder="Masukkan jumlah bayar"
            value={amountPaid}
            onChange={(e) => {
              setAmountPaid(e.target.value);
              setPaymentError('');
            }}
            error={paymentError}
            inputRef={amountPaidRef}
            required
          />
          {amountPaid && !isNaN(parseFloat(amountPaid)) && parseFloat(amountPaid) >= cartTotal && (
            <div className="bg-emerald-50 rounded-lg p-4">
              <p className="text-sm text-emerald-600">Kembalian</p>
              <p className="text-xl font-bold text-emerald-700">
                {formatRupiah(parseFloat(amountPaid) - cartTotal)}
              </p>
            </div>
          )}
        </div>
      </Modal>

      <Modal
        isOpen={showReceipt}
        onClose={() => setShowReceipt(false)}
        title="Struk Belanja"
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowReceipt(false)}>
              Tutup
            </Button>
            <Button onClick={handlePrint}>
              Cetak Struk
            </Button>
          </>
        }
      >
        {lastTransaction && (
          <div className="print-receipt">
            <div className="text-center border-b border-dashed border-slate-300 pb-3 mb-3">
              <h3 className="text-lg font-bold">Kasir POS</h3>
              <p className="text-xs text-slate-500">Toko Retail Terpercaya</p>
              <p className="text-xs text-slate-400 mt-1">{new Date(lastTransaction.transaction_date).toLocaleString('id-ID')}</p>
              <p className="text-xs text-slate-400">No: {lastTransaction.id}</p>
            </div>
            <div className="space-y-1 mb-3">
              {lastTransaction.items.map((item, i) => (
                <div key={i} className="flex justify-between text-xs">
                  <span>{item.name} x{item.quantity}</span>
                  <span>{formatRupiah(item.subtotal)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-dashed border-slate-300 pt-3 mb-3">
              <div className="flex justify-between font-bold text-sm">
                <span>Total</span>
                <span>{formatRupiah(lastTransaction.total_amount)}</span>
              </div>
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>Bayar</span>
                <span>{formatRupiah(lastTransaction.amount_paid)}</span>
              </div>
              <div className="flex justify-between text-xs text-slate-500">
                <span>Kembalian</span>
                <span>{formatRupiah(lastTransaction.change_amount)}</span>
              </div>
            </div>
            <p className="text-center text-xs text-slate-400">Terima kasih atas kunjungan Anda</p>
          </div>
        )}
      </Modal>

      <Modal
        isOpen={showClearConfirm}
        onClose={() => setShowClearConfirm(false)}
        title="Kosongkan Keranjang"
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowClearConfirm(false)}>
              Batal
            </Button>
            <Button variant="danger" onClick={clearCart}>
              Ya, Kosongkan
            </Button>
          </>
        }
      >
        <p className="text-sm text-slate-600">
          Apakah Anda yakin ingin menghapus seluruh isi keranjang belanja saat ini?
        </p>
      </Modal>
    </div>
  );
}
