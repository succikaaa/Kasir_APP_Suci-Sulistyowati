import { useMemo, useState } from 'react';
import { CalendarDays, TrendingUp, Receipt, DollarSign } from 'lucide-react';
import { useStore } from '../store/useStore';
import Table from '../components/Table';
import Modal from '../components/Modal';
import Button from '../components/Button';

export default function DailyReport() {
  const { products, getDailyReport } = useStore();
  const report = getDailyReport();
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  const formatRupiah = (num) => `Rp${num.toLocaleString('id-ID')}`;

  const stockColumns = [
    { header: 'Nama Barang', accessor: 'name' },
    {
      header: 'Harga Jual',
      accessor: 'price',
      render: (row) => formatRupiah(row.price),
    },
    {
      header: 'Sisa Stok',
      accessor: 'stock_quantity',
      render: (row) => {
        let colorClass = 'bg-emerald-100 text-emerald-700';
        if (row.stock_quantity <= 0) colorClass = 'bg-red-100 text-red-700';
        else if (row.stock_quantity <= 5) colorClass = 'bg-amber-100 text-amber-700';

        return (
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass}`}>
            {row.stock_quantity}
          </span>
        );
      },
    },
  ];

  const transactionColumns = [
    { header: 'No. Transaksi', accessor: 'id', render: (row) => `#${row.id}` },
    {
      header: 'Waktu',
      accessor: 'transaction_date',
      render: (row) => new Date(row.transaction_date).toLocaleTimeString('id-ID'),
    },
    {
      header: 'Total Bayar',
      accessor: 'total_amount',
      render: (row) => <span className="font-semibold">{formatRupiah(row.total_amount)}</span>,
    },
    {
      header: 'Item',
      accessor: 'items',
      render: (row) => row.items.length + ' produk',
    },
  ];

  const detailColumns = [
    { header: 'Produk', accessor: 'name' },
    { header: 'Harga Satuan', accessor: 'unit_price', render: (row) => formatRupiah(row.unit_price) },
    { header: 'Jumlah', accessor: 'quantity' },
    { header: 'Subtotal', accessor: 'subtotal', render: (row) => <span className="font-semibold">{formatRupiah(row.subtotal)}</span> },
  ];

  const lowStockProducts = useMemo(() =>
    products.filter(p => p.stock_quantity <= 5),
    [products]
  );

  const today = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Laporan Harian</h1>
        <p className="text-sm text-slate-500 mt-1">{today}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
              <DollarSign size={24} className="text-emerald-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Total Pendapatan</p>
              <p className="text-2xl font-bold text-emerald-600">{formatRupiah(report.totalRevenue)}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Receipt size={24} className="text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Jumlah Transaksi</p>
              <p className="text-2xl font-bold text-blue-600">{report.totalTransactions}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
              <TrendingUp size={24} className="text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Rata-rata per Transaksi</p>
              <p className="text-2xl font-bold text-amber-600">{formatRupiah(report.averageTransaction)}</p>
            </div>
          </div>
        </div>
      </div>

      {lowStockProducts.length > 0 && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
          <h3 className="text-sm font-semibold text-red-700 mb-2">
            Peringatan: {lowStockProducts.length} produk dengan stok menipis/habis
          </h3>
          <div className="flex flex-wrap gap-2">
            {lowStockProducts.map(p => (
              <span key={p.id} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700">
                {p.name}: {p.stock_quantity}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-3">Daftar Transaksi Hari Ini</h2>
        <Table
          columns={transactionColumns}
          data={report.transactions}
          emptyMessage="Tidak ada transaksi hari ini"
          onRowClick={(row) => setSelectedTransaction(row)}
        />
      </div>

      <div>
        <h2 className="text-lg font-semibold text-slate-900 mb-3">Sisa Stok Produk</h2>
        <Table
          columns={stockColumns}
          data={products}
          emptyMessage="Tidak ada data stok"
        />
      </div>

      <Modal
        isOpen={!!selectedTransaction}
        onClose={() => setSelectedTransaction(null)}
        title={`Detail Transaksi #${selectedTransaction?.id || ''}`}
        footer={
          <Button variant="secondary" onClick={() => setSelectedTransaction(null)}>
            Tutup
          </Button>
        }
      >
        {selectedTransaction && (
          <div className="space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Waktu</span>
              <span className="font-medium">{new Date(selectedTransaction.transaction_date).toLocaleString('id-ID')}</span>
            </div>
            <Table
              columns={detailColumns}
              data={selectedTransaction.items}
              emptyMessage="Tidak ada item"
            />
            <div className="border-t border-slate-200 pt-4 flex justify-between">
              <span className="font-semibold text-slate-900">Total</span>
              <span className="font-bold text-emerald-600">{formatRupiah(selectedTransaction.total_amount)}</span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
