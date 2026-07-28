import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { orderAPI } from '../../services/api';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import DashboardSidebar from '../../components/ui/DashboardSidebar';

export default function BuyerDashboard() {
  const { user } = useAuth();
  const { cart, cartCount } = useCart();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderAPI.getMy().then(({ data }) => setOrders(data.orders)).finally(() => setLoading(false));
  }, []);

  const stats = [
    { label: 'Total Orders', value: orders.length, icon: '📦', color: 'bg-blue-50 text-blue-700' },
    { label: 'Delivered', value: orders.filter(o => o.status === 'delivered').length, icon: '✅', color: 'bg-green-50 text-green-700' },
    { label: 'In Progress', value: orders.filter(o => ['confirmed','processing','shipped'].includes(o.status)).length, icon: '🚚', color: 'bg-yellow-50 text-yellow-700' },
    { label: 'Cart Items', value: cartCount, icon: '🛒', color: 'bg-terra-500/10 text-terra-600' },
  ];

  return (
    <div className="pt-16 min-h-screen bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <DashboardSidebar />
          <div className="flex-1 min-w-0 fade-in">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h1 className="font-serif text-2xl font-bold text-forest-600">Hello, {user?.name?.split(' ')[0]}! 👋</h1>
                <p className="text-gray-400 text-sm mt-1">Ready to discover fresh produce today?</p>
              </div>
              <Link to="/marketplace" className="btn-primary text-sm py-2.5">Browse Market</Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {stats.map((s) => (
                <div key={s.label} className="card p-5">
                  <div className={`w-10 h-10 ${s.color} rounded-xl flex items-center justify-center text-xl mb-3`}>{s.icon}</div>
                  <p className="text-2xl font-bold text-forest-600 font-serif">{loading ? '...' : s.value}</p>
                  <p className="text-gray-400 text-xs mt-1">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              {/* Recent orders */}
              <div className="card p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-serif font-bold text-forest-600">Recent Orders</h2>
                  <Link to="/buyer/orders" className="text-terra-500 text-sm hover:underline">View all →</Link>
                </div>
                {loading ? (
                  <div className="space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="h-14 bg-gray-100 rounded-xl animate-pulse" />)}</div>
                ) : orders.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="text-4xl mb-2">🛍️</div>
                    <p className="text-sm text-gray-400 mb-3">No orders yet</p>
                    <Link to="/marketplace" className="btn-primary text-xs py-2 px-4">Start Shopping</Link>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    {orders.slice(0, 4).map((order) => (
                      <Link key={order._id} to={`/buyer/orders/${order._id}`}
                        className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0 hover:bg-cream-50 rounded-lg px-2 transition-colors">
                        <div>
                          <p className="text-sm font-medium text-gray-700">#{order._id.slice(-6).toUpperCase()}</p>
                          <p className="text-xs text-gray-400">{new Date(order.createdAt).toLocaleDateString('en-IN')}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold text-forest-600">₹{order.totalAmount?.toLocaleString('en-IN')}</p>
                          <span className={`text-xs capitalize px-2 py-0.5 rounded-full ${
                            order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                            order.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                            'bg-blue-100 text-blue-700'
                          }`}>{order.status}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Cart preview */}
              <div className="card p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-serif font-bold text-forest-600">My Cart</h2>
                  <Link to="/buyer/cart" className="text-terra-500 text-sm hover:underline">View cart →</Link>
                </div>
                {cart.items?.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="text-4xl mb-2">🛒</div>
                    <p className="text-sm text-gray-400 mb-3">Your cart is empty</p>
                    <Link to="/marketplace" className="btn-primary text-xs py-2 px-4">Shop Now</Link>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-col gap-3 mb-4">
                      {cart.items?.slice(0, 4).map((item) => (
                        <div key={item._id} className="flex items-center gap-3">
                          <img src={item.product?.images?.[0] || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=40'} alt={item.product?.name} className="w-9 h-9 rounded-lg object-cover flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-700 truncate">{item.product?.name}</p>
                            <p className="text-xs text-gray-400">× {item.quantity}</p>
                          </div>
                          <p className="text-sm font-semibold text-forest-600 flex-shrink-0">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-gray-100 pt-3 flex items-center justify-between">
                      <span className="font-semibold text-gray-700">Total: ₹{cart.totalAmount?.toLocaleString('en-IN')}</span>
                      <Link to="/buyer/checkout" className="btn-primary text-sm py-2 px-5">Checkout</Link>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
