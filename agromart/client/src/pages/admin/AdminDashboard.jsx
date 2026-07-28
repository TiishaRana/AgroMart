import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminAPI } from '../../services/api';
import DashboardSidebar from '../../components/ui/DashboardSidebar';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminAPI.getStats().then(({ data }) => setStats(data.stats)).finally(() => setLoading(false));
  }, []);

  const cards = stats ? [
    { label: 'Total Users', value: stats.totalUsers, icon: '👥', color: 'bg-blue-50 text-blue-700', link: '/admin/users' },
    { label: 'Farmers', value: stats.totalFarmers, icon: '🌾', color: 'bg-forest-600/10 text-forest-600', link: '/admin/users?role=farmer' },
    { label: 'Buyers', value: stats.totalBuyers, icon: '🛒', color: 'bg-terra-500/10 text-terra-600', link: '/admin/users?role=buyer' },
    { label: 'Products', value: stats.totalProducts, icon: '📦', color: 'bg-purple-50 text-purple-700', link: '/admin/products' },
    { label: 'Total Orders', value: stats.totalOrders, icon: '🧾', color: 'bg-indigo-50 text-indigo-700', link: '/admin/orders' },
    { label: 'Open Disputes', value: stats.disputes, icon: '⚠️', color: 'bg-red-50 text-red-600', link: '/admin/orders?status=disputed' },
    { label: 'Total Revenue', value: `₹${stats.totalRevenue?.toLocaleString('en-IN') || 0}`, icon: '💰', color: 'bg-green-50 text-green-700', link: '/admin/orders' },
  ] : [];

  return (
    <div className="pt-16 min-h-screen bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <DashboardSidebar />
          <div className="flex-1 min-w-0 fade-in">
            <h1 className="font-serif text-2xl font-bold text-forest-600 mb-6">Admin Dashboard</h1>

            {loading ? (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[...Array(7)].map((_, i) => <div key={i} className="h-28 card animate-pulse bg-gray-100" />)}
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {cards.map((c) => (
                  <Link key={c.label} to={c.link} className="card p-5 hover:shadow-card-hover transition-shadow">
                    <div className={`w-10 h-10 ${c.color} rounded-xl flex items-center justify-center text-xl mb-3`}>{c.icon}</div>
                    <p className="text-2xl font-bold text-forest-600 font-serif">{c.value}</p>
                    <p className="text-gray-400 text-xs mt-1">{c.label}</p>
                  </Link>
                ))}
              </div>
            )}

            {stats?.disputes > 0 && (
              <div className="mt-6 bg-red-50 border border-red-200 rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">⚠️</span>
                  <div>
                    <p className="font-semibold text-red-700">{stats.disputes} Open Dispute{stats.disputes > 1 ? 's' : ''}</p>
                    <p className="text-red-500 text-sm">Require your attention</p>
                  </div>
                </div>
                <Link to="/admin/orders?status=disputed" className="px-4 py-2 bg-red-600 text-white rounded-xl text-sm font-medium hover:bg-red-700 transition-colors">
                  Review Now
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
