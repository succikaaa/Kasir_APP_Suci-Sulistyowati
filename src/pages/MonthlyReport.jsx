import { useState, useMemo } from 'react';
import { TrendingUp, DollarSign, Receipt, Package } from 'lucide-react';
import { useStore } from '../store/useStore';
import Table from '../components/Table';

const MONTHS = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

const YEARS = [2025, 2026, 2027];

export default function MonthlyReport() {
  const { products, getMonthlyReport, transactions } = useStore();
  const now = new Date();
  const [selectedMonth, setSelectedMonth] = useState(now.getMonth());
  const [selectedYear, setSelectedYear] = useState(now.getFullYear());

  const report = useMemo(() =>
    getMonthlyReport(selectedMonth, selectedYear),
    [getMonthlyReport, selectedMonth, selectedYear]
  );

  const formatRupiah = (num) => `Rp${num.toLocaleString('id-ID')}`;

  const monthlyData = useMemo(() => {
    const data = [];
    for (let y = 2026; y <= now.getFullYear(); y++) {
      const maxMonth = y === now.getFullYear() ? now.getMonth() : 11;
      for (let m = 0; m <= maxMonth; m++) {
        const monthTransactions = transactions.filter(t => {
          const d = new Date(t.transaction_date);
          return d.getMonth() === m && d.getFullYear() === y;
        });
        const revenue = monthTransactions.reduce((sum, t) => sum + t.total_amount, 0);
        const itemsSold = monthTransactions.reduce(
          (sum, t) => sum + t.items.reduce((s, i) => s + i.quantity, 0), 0
        );
        data.push({
          month: MONTHS[m],
          year: y,
          transactions: monthTransactions.length,
          revenue,
          itemsSold,
        });
      }
    }
    return data;
  }, [transactions]);

  const stockColumns = [
    { header: 'Nama Barang', accessor: 'name' },
    {
      header: 'Harga Jual',
      accessor: 'price',
      render: (row) => formatRupiah(row.price),
    },
    {
      header: 'Stok Akhir',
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

  const summaryColumns = [
    { header: 'Bulan', accessor: 'month', render: (row) => `${row.month} ${row.year}` },
    { header: 'Transaksi', accessor: 'transactions' },
    {
      header: 'Pendapatan',
      accessor: 'revenue',
      render: (row) => <span className="font-semibold">{formatRupiah(row.revenue)}</span>,
    },
    { header: 'Item Terjual', accessor: 'itemsSold' },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Laporan Bulanan</h1>
          <p className="text-sm text-slate-500 mt-1">Rekapitulasi pendapatan dan stok bulanan</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
            className="px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500"
          >
            {MONTHS.map((month, i) => (
              <option key={i} value={i}>{month}</option>
            ))}
          </select>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(parseInt(e.target.value))}
            className="px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500"
          >
            {YEARS.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>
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
              <p className="text-sm text-slate-500">Total Transaksi</p>
              <p className="text-2xl font-bold text-blue-600">{report.totalTransactions}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
              <Package size={24} className="text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Total Item Terjual</p>
              <p className="text-2xl font-bold text-amber-600">{report.totalItemsSold}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-3">Rekap Bulanan</h2>
        <Table
          columns={summaryColumns}
          data={monthlyData}
          emptyMessage="Tidak ada data rekap bulanan"
        />
      </div>

      <div>
        <h2 className="text-lg font-semibold text-slate-900 mb-3">Status Stok Akhir - {MONTHS[selectedMonth]} {selectedYear}</h2>
        <Table
          columns={stockColumns}
          data={products}
          emptyMessage="Tidak ada data stok"
        />
      </div>
    </div>
  );
}
