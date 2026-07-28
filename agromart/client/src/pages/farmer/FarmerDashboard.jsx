import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { orderAPI, productAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import DashboardSidebar from '../../components/ui/DashboardSidebar';

export default function FarmerDashboard() {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([orderAPI.getAnalytics(), orderAPI.getFarmer(), productAPI.getMy()])
      .then(([a, o, p]) => {
        setAnalytics(a.data.analytics);
        setRecentOrders(o.data.orders.slice(0, 5));
        setProducts(p.data.products);
      })
      .finally(() => setLoading(false));
  }, []);

  const stats = analytics ? [
    { label: 'Total Revenue', value: `₹${analytics.totalRevenue?.toLocaleString('en-IN') || 0}`, icon: '💰', color: 'bg-green-100 text-green-800' },
    { label: 'Total Orders', value: analytics.totalOrders || 0, icon: '📦', color: 'bg-blue-100 text-blue-800' },
    { label: 'Pending Orders', value: analytics.pendingOrders || 0, icon: '⏳', color: 'bg-yellow-100 text-yellow-800' },
    { label: 'Active Listings', value: products.filter(p => p.isActive).length, icon: '🌾', color: 'bg-forest-600/10 text-forest-600' },
  ] : [];

  return (
    <div className="pt-16 min-h-screen bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <DashboardSidebar />

          <div className="flex-1 min-w-0 fade-in">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h1 className="font-serif text-2xl font-bold text-forest-600">Welcome back, {user?.name?.split(' ')[0]}! 🌾</h1>
                <p className="text-gray-400 text-sm mt-1">Here's what's happening on your farm today.</p>
              </div>
              <Link to="/farmer/listings/add" className="btn-primary text-sm py-2.5">+ Add Listing</Link>
            </div>

            {loading ? (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {[...Array(4)].map((_, i) => <div key={i} className="h-28 card animate-pulse bg-gray-100" />)}
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {stats.map((s) => (
                  <div key={s.label} className="card p-5">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-3 ${s.color}`}>{s.icon}</div>
                    <p className="text-2xl font-bold text-forest-600 font-serif">{s.value}</p>
                    <p className="text-gray-400 text-xs mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="grid lg:grid-cols-2 gap-6">
              {/* Recent orders */}
              <div className="card p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-serif font-bold text-forest-600">Recent Orders</h2>
                  <Link to="/farmer/orders" className="text-terra-500 text-sm hover:underline">View all →</Link>
                </div>
                {recentOrders.length === 0 ? (
                  <div className="text-center py-8 text-gray-400">
                    <div className="text-4xl mb-2">📦</div>
                    <p className="text-sm">No orders yet</p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    {recentOrders.map((order) => (
                      <div key={order._id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                        <div>
                          <p className="text-sm font-medium text-gray-700">#{order._id.slice(-6).toUpperCase()}</p>
                          <p className="text-xs text-gray-400">{order.buyer?.name}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold text-forest-600">₹{order.totalAmount?.toLocaleString('en-IN')}</p>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                            order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                            order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                            order.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                            'bg-blue-100 text-blue-700'
                          }`}>{order.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* My listings preview */}
              <div className="card p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-serif font-bold text-forest-600">My Listings</h2>
                  <Link to="/farmer/listings" className="text-terra-500 text-sm hover:underline">Manage →</Link>
                </div>
                {products.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="text-4xl mb-2">🌱</div>
                    <p className="text-sm text-gray-400 mb-3">No listings yet</p>
                    <Link to="/farmer/listings/add" className="btn-primary text-xs py-2 px-4">Add Your First Product</Link>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    {products.slice(0, 4).map((p) => (
                      <div key={p._id} className="flex items-center gap-3 py-2 border-b border-gray-100 last:border-0">
                        <img src={p.images?.[0] || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=60'} alt={p.name} className="w-10 h-10 rounded-xl object-cover flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-700 truncate">{p.name}</p>
                          <p className="text-xs text-gray-400">₹{p.price}/{p.priceUnit} · {p.quantity} {p.quantityUnit} left</p>
                        </div>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${p.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                          {p.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
