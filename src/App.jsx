import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useStore } from './store/useStore';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Login from './pages/Login';
import Transaction from './pages/Transaction';
import StockManagement from './pages/StockManagement';
import DailyReport from './pages/DailyReport';
import MonthlyReport from './pages/MonthlyReport';
import NotFound from './pages/NotFound';
import Redirector from './pages/Redirector';

function ProtectedLayout() {
  const { session } = useStore();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!session) return <Navigate to="/login" replace />;

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed(!collapsed)}
        mobileOpen={mobileOpen}
        onToggleMobile={() => setMobileOpen(!mobileOpen)}
      />
      <div className={`flex-1 flex flex-col transition-all duration-300 ${collapsed ? 'lg:ml-[72px]' : 'lg:ml-64'}`}>
        <Topbar onToggleMobile={() => setMobileOpen(true)} />
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function PublicRoute() {
  const { session } = useStore();
  if (session) return <Navigate to="/transaksi" replace />;
  return <Outlet />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/redirector" element={<Redirector />} />

        <Route element={<PublicRoute />}>
          <Route path="/login" element={<Login />} />
        </Route>

        <Route element={<ProtectedLayout />}>
          <Route path="/transaksi" element={<Transaction />} />
          <Route path="/stok" element={<StockManagement />} />
          <Route path="/laporan/harian" element={<DailyReport />} />
          <Route path="/laporan/bulanan" element={<MonthlyReport />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
