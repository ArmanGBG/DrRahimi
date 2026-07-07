'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (data.success) {
        localStorage.setItem('admin_token', data.token);
        localStorage.setItem('admin_name', data.admin.name);
        router.push('/admin/dashboard');
      } else {
        setError(data.error || 'خطا در ورود');
      }
    } catch {
      setError('خطا در اتصال به سرور');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark flex items-center justify-center p-4" dir="rtl">
      <div className="bg-brand-dark/80 backdrop-blur-md border border-white/10 rounded-lg p-8 w-full max-w-md shadow-2xl">
        <div className="text-center mb-8">
          <img src="/logo.png" alt="لوگو" className="w-20 h-20 object-contain mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white">پنل مدیریت</h1>
          <p className="text-gray-400 mt-2">کلینیک ارتودنسی دکتر رحیمی</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-gray-300 mb-1 text-sm">نام کاربری</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-brand-primary/50 border border-brand-accent/30 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-accent"
              placeholder="نام کاربری"
              required
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-1 text-sm">رمز عبور</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-brand-primary/50 border border-brand-accent/30 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-accent"
              placeholder="رمز عبور"
              required
            />
          </div>

          {error && (
            <p className="text-red-400 text-sm text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand-accent text-white font-bold py-3 rounded-lg hover:bg-[#FFE5B4] hover:text-brand-dark transition-colors disabled:opacity-50"
          >
            {loading ? 'در حال ورود...' : 'ورود'}
          </button>
        </form>
      </div>
    </div>
  );
}
