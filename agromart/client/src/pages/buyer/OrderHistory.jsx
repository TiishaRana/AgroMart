import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { orderAPI } from '../../services/api';
import DashboardSidebar from '../../components/ui/DashboardSidebar';

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    orderAPI.getMy().then(({ data }) => setOrders(data.orders)).finally(() => setLoading(false));
  }, []);

  const filtered = filter === 'all' ? orders : orders.filter((o) => o.status === filter);

  const statusColor = (s) => ({
    pending: 'bg-yellow-100 text-yellow-700',
    confirmed: 'bg-blue-100 text-blue-700',
    processing: 'bg-purple-100 text-purple-700',
    shipped: 'bg-indigo-100 text-indigo-700',
    delivered: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
    disputed: 'bg-orange-100 text-orange-700',
  }[s] || 'bg-gray-100 text-gray-600');

  return (
    <div className="pt-16 min-h-screen bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <DashboardSidebar />
          <div className="flex-1 min-w-0 fade-in">
            <h1 className="font-serif text-2xl font-bold text-forest-600 mb-6">My Orders</h1>

            <div className="flex gap-2 flex-wrap mb-6">
              {['all', 'pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].map((s) => (
                <button key={s} onClick={() => setFilter(s)}
                  className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition-colors ${filter === s ? 'bg-forest-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'}`}>
                  {s}
                </button>
              ))}
            </div>

            {loading ? (
              <div className="space-y-4">{[...Array(3)].map((_, i) => <div key={i} className="h-28 card animate-pulse bg-gray-100" />)}</div>
            ) : filtered.length === 0 ? (
              <div className="card p-12 text-center">
                <div className="text-5xl mb-3">📦</div>
                <p className="text-gray-400">No orders found</p>
                <Link to="/marketplace" className="btn-primary mt-4 justify-center">Shop Now</Link>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {filtered.map((order) => (
                  <Link key={order._id} to={`/buyer/orders/${order._id}`} className="card p-5 hover:shadow-card-hover transition-shadow block">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                      <div>
                        <p className="font-semibold text-forest-600">Order #{order._id.slice(-6).toUpperCase()}</p>
                        <p className="text-gray-400 text-xs">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full capitalize ${statusColor(order.status)}`}>{order.status}</span>
                        <span className="font-bold text-forest-600 text-lg">₹{order.totalAmount?.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      {order.items?.slice(0, 3).map((item) => (
                        <div key={item._id} className="flex items-center gap-1.5 bg-cream-100 rounded-xl px-3 py-1.5 text-xs text-gray-600">
                          <img src={item.image || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=24'} alt="" className="w-5 h-5 rounded object-cover" />
                          {item.name} × {item.quantity}
                        </div>
                      ))}
                      {order.items?.length > 3 && (
                        <span className="text-xs text-gray-400">+{order.items.length - 3} more</span>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
