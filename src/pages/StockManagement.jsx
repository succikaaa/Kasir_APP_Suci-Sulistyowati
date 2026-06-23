import { useState, useMemo, useRef, useEffect } from 'react';
import { Plus, Search } from 'lucide-react';
import { useStore } from '../store/useStore';
import Button from '../components/Button';
import Input from '../components/Input';
import Table from '../components/Table';
import Modal from '../components/Modal';

export default function StockManagement() {
  const { products, addProduct } = useStore();
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');
  const [formData, setFormData] = useState({ name: '', price: '', stock_quantity: '' });
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const nameRef = useRef(null);
  const priceRef = useRef(null);
  const stockRef = useRef(null);

  const filteredProducts = useMemo(() => {
    if (!search.trim()) return products;
    return products.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  const formatRupiah = (num) => `Rp${num.toLocaleString('id-ID')}`;

  const getStockBadge = (stock) => {
    if (stock <= 0) return { bg: 'bg-red-100', text: 'text-red-700', label: 'Habis' };
    if (stock <= 5) return { bg: 'bg-amber-100', text: 'text-amber-700', label: 'Menipis' };
    return { bg: 'bg-emerald-100', text: 'text-emerald-700', label: 'Aman' };
  };

  const columns = [
    { header: 'ID', accessor: 'id', render: (row) => <span className="text-slate-400">#{row.id}</span> },
    { header: 'Nama Barang', accessor: 'name' },
    {
      header: 'Harga Jual',
      accessor: 'price',
      render: (row) => <span className="font-semibold">{formatRupiah(row.price)}</span>,
    },
    {
      header: 'Stok',
      accessor: 'stock_quantity',
      render: (row) => {
        const badge = getStockBadge(row.stock_quantity);
        return (
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${badge.bg} ${badge.text}`}>
            {row.stock_quantity} - {badge.label}
          </span>
        );
      },
    },
  ];

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Nama barang harus diisi';
    if (!formData.price || parseFloat(formData.price) < 0) newErrors.price = 'Harga jual tidak boleh bernilai negatif atau kurang dari Rp 0';
    if (formData.stock_quantity === '' || parseInt(formData.stock_quantity) < 0) newErrors.stock_quantity = 'Kuantitas stok tidak boleh bernilai negatif';
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      if (newErrors.name) nameRef.current?.focus();
      else if (newErrors.price) priceRef.current?.focus();
      else if (newErrors.stock_quantity) stockRef.current?.focus();
    }

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    setSuccessMsg('');
    if (!validateForm()) return;

    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 400));

    const result = addProduct({
      name: formData.name.trim(),
      price: parseFloat(formData.price),
      stock_quantity: parseInt(formData.stock_quantity),
    });

    setIsSaving(false);

    if (result.success) {
      setShowModal(false);
      setFormData({ name: '', price: '', stock_quantity: '' });
      setErrors({});
      setSuccessMsg('Produk baru berhasil ditambahkan!');
      setTimeout(() => setSuccessMsg(''), 3000);
    } else {
      setErrors({ name: result.message });
      nameRef.current?.focus();
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setFormData({ name: '', price: '', stock_quantity: '' });
    setErrors({});
  };

  useEffect(() => {
    if (showModal) {
      setTimeout(() => nameRef.current?.focus(), 100);
    }
  }, [showModal]);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manajemen Stok Barang</h1>
          <p className="text-sm text-slate-500 mt-1">Kelola inventaris produk toko</p>
        </div>
        <Button onClick={() => setShowModal(true)}>
          <Plus size={18} />
          Tambah Barang
        </Button>
      </div>

      {successMsg && (
        <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-sm text-emerald-700">
          {successMsg}
        </div>
      )}

      <div className="mb-4">
        <div className="relative max-w-md">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Cari barang..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500"
          />
        </div>
      </div>

      <Table
        columns={columns}
        data={filteredProducts}
        emptyMessage="Tidak ada data barang"
      />

      <Modal
        isOpen={showModal}
        onClose={handleCloseModal}
        title="Tambah Produk Baru"
        footer={
          <>
            <Button variant="secondary" onClick={handleCloseModal} disabled={isSaving}>
              Batal
            </Button>
            <Button onClick={handleSubmit} loading={isSaving}>
              Simpan Data
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            label="Nama Barang"
            placeholder="Masukkan nama barang"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            error={errors.name}
            inputRef={nameRef}
            required
          />
          <Input
            label="Harga Jual"
            type="number"
            placeholder="Masukkan harga jual (Rp)"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            error={errors.price}
            inputRef={priceRef}
            required
          />
          <Input
            label="Kuantitas Stok Awal"
            type="number"
            placeholder="Masukkan jumlah stok awal"
            value={formData.stock_quantity}
            onChange={(e) => setFormData({ ...formData, stock_quantity: e.target.value })}
            error={errors.stock_quantity}
            inputRef={stockRef}
            required
          />
        </div>
      </Modal>
    </div>
  );
}
