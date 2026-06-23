import { Navigate } from 'react-router-dom';
import { useStore } from '../store/useStore';

export default function Redirector() {
  const { session } = useStore();
  if (session) return <Navigate to="/transaksi" replace />;
  return <Navigate to="/login" replace />;
}
