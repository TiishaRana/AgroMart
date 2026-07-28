import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/';

  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.name}!`);
      if (user.role === 'farmer') navigate('/farmer/dashboard');
      else if (user.role === 'admin') navigate('/admin');
      else navigate('/buyer/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-16 flex items-center justify-center bg-cream-100 px-4">
      <div className="w-full max-w-4xl grid md:grid-cols-2 gap-0 bg-white rounded-3xl shadow-card-hover overflow-hidden">
        {/* Left panel */}
        <div className="hidden md:flex flex-col justify-between bg-forest-600 p-10 text-white">
          <div>
            <div className="flex items-center gap-2 mb-10">
              <div className="w-9 h-9 bg-terra-500 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 008 20C19 20 22 3 22 3c-1 2-8 4-8 4s-3 4-3 8c0 0-1-6 6-7z"/>
                </svg>
              </div>
              <span className="font-serif font-bold text-xl">AgroMart</span>
            </div>
            <h2 className="font-serif text-3xl font-bold mb-4">Welcome back to the farm community</h2>
            <p className="text-cream-300 leading-relaxed">Connect with farmers, discover fresh produce, and trade directly — no middlemen.</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[['1,200+', 'Farmers'], ['₹2Cr+', 'Traded'], ['25K+', 'Buyers'], ['4.8★', 'Rating']].map(([v, l]) => (
              <div key={l} className="bg-white/10 rounded-xl p-3">
                <div className="font-bold text-terra-400 text-lg">{v}</div>
                <div className="text-cream-300 text-xs">{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: form */}
        <div className="p-8 md:p-10 flex flex-col justify-center">
          <h2 className="font-serif text-2xl font-bold text-forest-600 mb-1">Sign In</h2>
          <p className="text-gray-400 text-sm mb-8">
            New here?{' '}
            <Link to="/register" className="text-terra-500 font-medium hover:underline">Create an account</Link>
          </p>

          {/* Demo credentials */}
          <div className="bg-cream-100 rounded-xl p-3 mb-6 text-xs text-gray-500">
            <p className="font-semibold text-gray-700 mb-1">Demo credentials:</p>
            <p>Farmer: rajesh@agromart.com / farmer123</p>
            <p>Buyer: anita@example.com / buyer123</p>
            <p>Admin: admin@agromart.com / admin123</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                required
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="Your password"
                  required
                  className="input-field pr-11"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs">
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary justify-center py-3.5 mt-2">
              {loading ? (
                <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Signing in...</>
              ) : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
