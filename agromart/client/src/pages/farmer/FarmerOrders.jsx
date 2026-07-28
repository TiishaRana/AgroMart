import { useEffect, useState } from 'react';
import { orderAPI } from '../../services/api';
import DashboardSidebar from '../../components/ui/DashboardSidebar';
import toast from 'react-hot-toast';

const STATUS_OPTIONS = ['confirmed', 'processing', 'shipped', 'delivered'];

export default function FarmerOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    orderAPI.getFarmer().then(({ data }) => setOrders(data.orders)).finally(() => setLoading(false));
  }, []);

  const handleStatusUpdate = async (orderId, status) => {
    try {
      const { data } = await orderAPI.updateStatus(orderId, { status });
      setOrders(orders.map((o) => (o._id === orderId ? data.order : o)));
      toast.success(`Order marked as ${status}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update status');
    }
  };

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
            <h1 className="font-serif text-2xl font-bold text-forest-600 mb-6">Orders</h1>

            {/* Filter pills */}
            <div className="flex gap-2 flex-wrap mb-6">
              {['all', 'pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].map((s) => (
                <button key={s} onClick={() => setFilter(s)}
                  className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition-colors ${filter === s ? 'bg-forest-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'}`}>
                  {s}
                </button>
              ))}
            </div>

            {loading ? (
              <div className="card p-6 space-y-4">{[...Array(3)].map((_, i) => <div key={i} className="h-20 bg-gray-100 rounded-xl animate-pulse" />)}</div>
            ) : filtered.length === 0 ? (
              <div className="card p-12 text-center text-gray-400">
                <div className="text-5xl mb-3">📦</div>
                <p>No orders found</p>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {filtered.map((order) => (
                  <div key={order._id} className="card p-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                      <div>
                        <p className="font-semibold text-forest-600">Order #{order._id.slice(-6).toUpperCase()}</p>
                        <p className="text-gray-400 text-xs">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full capitalize ${statusColor(order.status)}`}>{order.status}</span>
                        <span className="font-bold text-forest-600">₹{order.totalAmount?.toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                    {/* Items */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {order.items?.map((item) => (
                        <div key={item._id} className="flex items-center gap-2 bg-cream-100 rounded-xl px-3 py-2">
                          <img src={item.image || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=40'} alt={item.name} className="w-8 h-8 rounded-lg object-cover" />
                          <span className="text-xs text-gray-700">{item.name} × {item.quantity}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                      <div className="flex-1">
                        <p className="text-sm text-gray-600">
                          <span className="font-medium">Buyer:</span> {order.buyer?.name} · {order.buyer?.phone}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">
                          {order.shippingAddress?.city}, {order.shippingAddress?.state}
                        </p>
                      </div>
                      {!['delivered', 'cancelled'].includes(order.status) && (
                        <div className="flex gap-2">
                          {STATUS_OPTIONS.filter((s) => {
                            const idx = STATUS_OPTIONS.indexOf(s);
                            const curIdx = STATUS_OPTIONS.indexOf(order.status);
                            return idx === curIdx + 1;
                          }).map((s) => (
                            <button key={s} onClick={() => handleStatusUpdate(order._id, s)}
                              className="text-xs px-4 py-2 bg-forest-600 text-white rounded-xl hover:bg-forest-500 transition-colors capitalize">
                              Mark as {s}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
