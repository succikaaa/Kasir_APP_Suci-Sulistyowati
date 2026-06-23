import { useNavigate } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';
import Button from '../components/Button';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="text-center">
        <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <AlertTriangle size={32} className="text-amber-600" />
        </div>
        <h1 className="text-6xl font-bold text-slate-300 mb-2">404</h1>
        <h2 className="text-xl font-semibold text-slate-900 mb-2">Halaman Tidak Ditemukan</h2>
        <p className="text-sm text-slate-500 mb-6">
          Halaman yang Anda cari tidak tersedia atau telah dipindahkan.
        </p>
        <Button onClick={() => navigate('/transaksi')}>
          Kembali ke Transaksi
        </Button>
      </div>
    </div>
  );
}
