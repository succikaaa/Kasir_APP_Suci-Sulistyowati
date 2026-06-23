import { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, Package, CalendarDays, TrendingUp, LogOut, User, Menu, X, ChevronLeft } from 'lucide-react';
import { useStore } from '../store/useStore';

const menuItems = [
  { path: '/transaksi', label: 'Transaksi', icon: ShoppingCart },
  { path: '/stok', label: 'Kelola Stok', icon: Package },
  { path: '/laporan/harian', label: 'Laporan Harian', icon: CalendarDays },
  { path: '/laporan/bulanan', label: 'Laporan Bulanan', icon: TrendingUp },
];

export default function Sidebar({ collapsed, onToggleCollapse, mobileOpen, onToggleMobile }) {
  const { session, logout } = useStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  useEffect(() => {
    onToggleMobile(false);
  }, [location.pathname]);

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden"
          onClick={() => onToggleMobile(false)}
        />
      )}

      <aside
        className={`fixed left-0 top-0 h-screen bg-white border-r border-slate-200 shadow-md flex flex-col z-50 transition-all duration-300 ${
          collapsed ? 'w-[72px]' : 'w-64'
        } ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className={`border-b border-slate-200 flex items-center ${collapsed ? 'justify-center p-4' : 'justify-between p-6'}`}>
          {!collapsed && (
            <div>
              <h1 className="text-xl font-bold text-emerald-600">Kasir POS</h1>
              <p className="text-xs text-slate-500 mt-1">Sistem Kasir Toko</p>
            </div>
          )}
          {collapsed && (
            <span className="text-lg font-bold text-emerald-600">KP</span>
          )}
          <button
            onClick={onToggleCollapse}
            className="hidden lg:flex text-slate-400 hover:text-slate-600 transition-colors"
          >
            {collapsed ? <Menu size={20} /> : <ChevronLeft size={20} />}
          </button>
          <button
            onClick={() => onToggleMobile(false)}
            className="lg:hidden text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              title={collapsed ? item.label : undefined}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg text-sm font-medium transition-colors ${
                  collapsed ? 'justify-center p-3' : 'px-4 py-3'
                } ${
                  isActive
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'text-slate-600 hover:bg-slate-100'
                }`
              }
            >
              <item.icon size={20} />
              {!collapsed && item.label}
            </NavLink>
          ))}
        </nav>

        <div className={`border-t border-slate-200 ${collapsed ? 'p-4' : 'p-4'}`}>
          {!collapsed && (
            <div className="flex items-center gap-3 px-4 py-2 mb-2">
              <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                <User size={16} className="text-emerald-600" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-900 truncate">{session?.full_name || 'Kasir'}</p>
                <p className="text-xs text-slate-500 truncate">{session?.username || ''}</p>
              </div>
            </div>
          )}
          {collapsed && (
            <div className="flex justify-center mb-2">
              <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                <User size={16} className="text-emerald-600" />
              </div>
            </div>
          )}
          <button
            onClick={handleLogout}
            title={collapsed ? 'Keluar' : undefined}
            className={`w-full flex items-center gap-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors ${
              collapsed ? 'justify-center p-3' : 'px-4 py-3'
            }`}
          >
            <LogOut size={20} />
            {!collapsed && 'Keluar'}
          </button>
        </div>
      </aside>
    </>
  );
}
