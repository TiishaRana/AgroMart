import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: searchParams.get('role') || 'buyer',
    phone: '',
    farmName: '',
    farmDescription: '',
    city: '',
    state: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    if (form.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      const payload = {
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role,
        phone: form.phone,
        location: { city: form.city, state: form.state },
        ...(form.role === 'farmer' && { farmName: form.farmName, farmDescription: form.farmDescription }),
      };
      const user = await register(payload);
      toast.success(`Welcome to AgroMart, ${user.name}!`);
      if (user.role === 'farmer') navigate('/farmer/dashboard');
      else navigate('/buyer/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div className="min-h-screen pt-20 pb-10 flex items-center justify-center bg-cream-100 px-4">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-card-hover p-8 md:p-10">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <div className="w-9 h-9 bg-forest-600 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 008 20C19 20 22 3 22 3c-1 2-8 4-8 4s-3 4-3 8c0 0-1-6 6-7z"/>
              </svg>
            </div>
            <span className="font-serif font-bold text-xl text-forest-600">AgroMart</span>
          </Link>
          <h2 className="font-serif text-2xl font-bold text-forest-600">Create Your Account</h2>
          <p className="text-gray-400 text-sm mt-1">
            Already have one?{' '}
            <Link to="/login" className="text-terra-500 font-medium hover:underline">Sign in</Link>
          </p>
        </div>

        {/* Role toggle */}
        <div className="flex gap-1 bg-cream-100 rounded-2xl p-1.5 mb-8">
          {['buyer', 'farmer'].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setForm({ ...form, role: r })}
              className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all capitalize ${
                form.role === r
                  ? r === 'farmer'
                    ? 'bg-forest-600 text-white shadow-md'
                    : 'bg-terra-500 text-white shadow-md'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {r === 'farmer' ? '🌾 I\'m a Farmer' : '🛒 I\'m a Buyer'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
            <input type="text" value={form.name} onChange={set('name')} placeholder="Rajesh Kumar" required className="input-field" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address *</label>
            <input type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" required className="input-field" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
            <input type="tel" value={form.phone} onChange={set('phone')} placeholder="+91 98765 43210" className="input-field" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Password *</label>
            <input type="password" value={form.password} onChange={set('password')} placeholder="Min 6 characters" required className="input-field" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Confirm Password *</label>
            <input type="password" value={form.confirmPassword} onChange={set('confirmPassword')} placeholder="Repeat password" required className="input-field" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">City</label>
            <input type="text" value={form.city} onChange={set('city')} placeholder="Amritsar" className="input-field" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">State</label>
            <input type="text" value={form.state} onChange={set('state')} placeholder="Punjab" className="input-field" />
          </div>

          {form.role === 'farmer' && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Farm Name</label>
                <input type="text" value={form.farmName} onChange={set('farmName')} placeholder="Green Valley Farm" className="input-field" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">About Your Farm</label>
                <textarea value={form.farmDescription} onChange={set('farmDescription')} placeholder="Tell buyers about your farm, crops you grow, farming practices..." rows={3} className="input-field resize-none" />
              </div>
            </>
          )}

          <div className="sm:col-span-2">
            <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3.5">
              {loading ? (
                <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Creating account...</>
              ) : `Join as ${form.role === 'farmer' ? 'Farmer' : 'Buyer'}`}
            </button>
            <p className="text-gray-400 text-xs text-center mt-3">
              By joining, you agree to our <a href="#" className="underline">Terms of Service</a> and <a href="#" className="underline">Privacy Policy</a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
