import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Card from '../components/ui/Card';
import authService from '../services/auth.service';

export default function LoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await authService.login(formData);

      // Check if user is admin and redirect accordingly
      if (result.data?.user?.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login gagal. Periksa email dan password Anda.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FBF8FD' }}>
      <Navbar />

      <section className="flex-grow flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-display-lg mb-4" style={{ color: '#0F224A' }}>
              Masuk ke Akun Anda
            </h1>
            <p className="text-body-md" style={{ color: '#45464E' }}>
              Belum punya akun?{' '}
              <Link to="/register" className="font-semibold hover:underline" style={{ color: '#795900' }}>
                Daftar sekarang
              </Link>
            </p>
          </div>

          <Card>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-4 rounded" style={{ backgroundColor: '#FFDAD6', color: '#93000A' }}>
                  <p className="text-sm">{error}</p>
                </div>
              )}

              <div>
                <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  className="input-field"
                  placeholder="nama@email.com"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                />
              </div>

              <div>
                <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={e => setFormData({ ...formData, password: e.target.value })}
                  className="input-field"
                  placeholder="••••••••"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-4 text-body-lg font-semibold"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                {loading ? 'Memproses...' : 'Masuk'}
              </button>
            </form>
          </Card>

          <p className="text-center mt-6 text-body-sm" style={{ color: '#45464E' }}>
            Dengan masuk, Anda menyetujui{' '}
            <Link to="/terms" className="font-medium hover:underline" style={{ color: '#795900' }}>
              Syarat & Ketentuan
            </Link>{' '}
            kami
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
