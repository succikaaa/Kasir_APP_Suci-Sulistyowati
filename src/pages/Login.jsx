import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useStore } from '../store/useStore';
import Input from '../components/Input';
import Button from '../components/Button';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login, session } = useStore();
  const navigate = useNavigate();
  const usernameRef = useRef(null);

  useEffect(() => {
    if (session) navigate('/transaksi', { replace: true });
  }, [session, navigate]);

  useEffect(() => {
    usernameRef.current?.focus();
  }, []);

  const validate = () => {
    const newErrors = {};
    if (!username.trim()) newErrors.username = 'Username harus diisi';
    if (!password.trim()) newErrors.password = 'Password harus diisi';
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      if (newErrors.username) usernameRef.current?.focus();
    }

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');
    if (!validate()) return;

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));

    const result = login(username, password);
    setIsLoading(false);

    if (result.success) {
      navigate('/transaksi', { replace: true });
    } else {
      setLoginError(result.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <ShoppingCart size={32} className="text-emerald-600" />
          </div>
          <h1 className="text-[32px] font-bold text-slate-900 leading-tight">Kasir POS</h1>
          <p className="text-slate-500 mt-2">Sistem Kasir Toko</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-xl font-semibold text-slate-900 mb-6">Masuk ke Akun</h2>

          {loginError && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
              {loginError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Username"
              placeholder="Masukkan username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              error={errors.username}
              inputRef={usernameRef}
              required
            />
            <Input
              label="Password"
              type="password"
              placeholder="Masukkan password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              required
            />
            <Button type="submit" className="w-full" loading={isLoading}>
              Masuk
            </Button>
          </form>

          <p className="mt-4 text-xs text-slate-400 text-center">
            Demo: kasir01 / password123
          </p>
        </div>
      </div>
    </div>
  );
}
