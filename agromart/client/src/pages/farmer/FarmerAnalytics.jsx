import { useEffect, useState } from 'react';
import { orderAPI } from '../../services/api';
import DashboardSidebar from '../../components/ui/DashboardSidebar';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function FarmerAnalytics() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderAPI.getAnalytics().then(({ data }) => setAnalytics(data.analytics)).finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="pt-16 min-h-screen bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 py-8 flex gap-8">
        <DashboardSidebar />
        <div className="flex-1 flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-forest-600 border-t-terra-500 rounded-full animate-spin" />
        </div>
      </div>
    </div>
  );

  const stats = [
    { label: 'Total Revenue', value: `₹${analytics?.totalRevenue?.toLocaleString('en-IN') || 0}`, icon: '💰', color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Total Orders', value: analytics?.totalOrders || 0, icon: '📦', color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Delivered', value: analytics?.deliveredOrders || 0, icon: '✅', color: 'text-forest-600', bg: 'bg-forest-600/5' },
    { label: 'Pending', value: analytics?.pendingOrders || 0, icon: '⏳', color: 'text-yellow-600', bg: 'bg-yellow-50' },
  ];

  return (
    <div className="pt-16 min-h-screen bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <DashboardSidebar />
          <div className="flex-1 min-w-0 fade-in">
            <h1 className="font-serif text-2xl font-bold text-forest-600 mb-6">Sales Analytics</h1>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {stats.map((s) => (
                <div key={s.label} className="card p-5">
                  <div className={`w-10 h-10 ${s.bg} rounded-xl flex items-center justify-center text-xl mb-3`}>{s.icon}</div>
                  <p className={`text-2xl font-bold font-serif ${s.color}`}>{s.value}</p>
                  <p className="text-gray-400 text-xs mt-1">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Revenue chart */}
            <div className="card p-6">
              <h2 className="font-serif font-bold text-forest-600 mb-6">Monthly Revenue</h2>
              {analytics?.monthlySales?.length > 0 ? (
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={analytics.monthlySales} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9ca3af' }} />
                    <YAxis tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                    <Tooltip
                      formatter={(value) => [`₹${value.toLocaleString('en-IN')}`, 'Revenue']}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                    />
                    <Bar dataKey="revenue" fill="#1F3D2B" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="text-center py-16 text-gray-400">
                  <div className="text-4xl mb-3">📊</div>
                  <p>No sales data yet. Start selling to see your analytics!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
