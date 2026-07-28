import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { orderAPI } from '../../services/api';
import DashboardSidebar from '../../components/ui/DashboardSidebar';
import toast from 'react-hot-toast';

const STEPS = ['pending', 'confirmed', 'processing', 'shipped', 'delivered'];

export default function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    orderAPI.getOne(id).then(({ data }) => setOrder(data.order)).finally(() => setLoading(false));
  }, [id]);

  const handleCancel = async () => {
    const reason = window.prompt('Please provide a reason for cancellation:');
    if (!reason) return;
    setCancelling(true);
    try {
      const { data } = await orderAPI.cancel(id, { cancelReason: reason });
      setOrder(data.order);
      toast.success('Order cancelled');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to cancel');
    } finally {
      setCancelling(false);
    }
  };

  const handleDispute = async () => {
    const reason = window.prompt('Describe your issue:');
    if (!reason) return;
    try {
      const { data } = await orderAPI.dispute(id, { disputeReason: reason });
      setOrder(data.order);
      toast.success('Dispute raised. Our team will review it.');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to raise dispute');
    }
  };

  const statusColor = (s) => ({
    pending: 'bg-yellow-100 text-yellow-700',
    confirmed: 'bg-blue-100 text-blue-700',
    processing: 'bg-purple-100 text-purple-700',
    shipped: 'bg-indigo-100 text-indigo-700',
    delivered: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
    disputed: 'bg-orange-100 text-orange-700',
  }[s] || 'bg-gray-100 text-gray-600');

  if (loading) return <div className="pt-20 flex items-center justify-center min-h-screen"><div className="w-10 h-10 border-4 border-forest-600 border-t-terra-500 rounded-full animate-spin" /></div>;
  if (!order) return <div className="pt-20 text-center text-gray-400">Order not found</div>;

  const stepIdx = STEPS.indexOf(order.status);

  return (
    <div className="pt-16 min-h-screen bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <DashboardSidebar />
          <div className="flex-1 min-w-0 fade-in">
            <div className="flex items-center justify-between mb-6">
              <div>
                <Link to="/buyer/orders" className="text-terra-500 text-sm hover:underline">← My Orders</Link>
                <h1 className="font-serif text-2xl font-bold text-forest-600 mt-1">Order #{order._id.slice(-6).toUpperCase()}</h1>
                <p className="text-gray-400 text-sm">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
              </div>
              <span className={`text-sm font-semibold px-3 py-1.5 rounded-full capitalize ${statusColor(order.status)}`}>{order.status}</span>
            </div>

            {/* Progress tracker */}
            {!['cancelled', 'disputed'].includes(order.status) && (
              <div className="card p-6 mb-6">
                <h2 className="font-serif font-bold text-forest-600 mb-4">Order Tracking</h2>
                <div className="flex items-center gap-0 overflow-x-auto pb-2">
                  {STEPS.map((step, i) => (
                    <div key={step} className="flex items-center flex-shrink-0">
                      <div className="flex flex-col items-center">
                        <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-colors ${
                          i <= stepIdx ? 'bg-forest-600 border-forest-600 text-white' : 'bg-white border-gray-200 text-gray-300'
                        }`}>
                          {i < stepIdx ? '✓' : i + 1}
                        </div>
                        <span className={`text-xs mt-2 capitalize whitespace-nowrap ${i <= stepIdx ? 'text-forest-600 font-medium' : 'text-gray-400'}`}>{step}</span>
                      </div>
                      {i < STEPS.length - 1 && (
                        <div className={`h-0.5 w-12 sm:w-20 mx-1 mb-5 transition-colors ${i < stepIdx ? 'bg-forest-600' : 'bg-gray-200'}`} />
                      )}
                    </div>
                  ))}
                </div>
                {order.estimatedDelivery && (
                  <p className="text-sm text-gray-500 mt-3">Est. Delivery: {new Date(order.estimatedDelivery).toLocaleDateString('en-IN', { day: 'numeric', month: 'long' })}</p>
                )}
              </div>
            )}

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Items */}
              <div className="lg:col-span-2">
                <div className="card p-6 mb-6">
                  <h2 className="font-serif font-bold text-forest-600 mb-4">Order Items</h2>
                  <div className="flex flex-col gap-3">
                    {order.items.map((item) => (
                      <div key={item._id} className="flex items-center gap-4 py-3 border-b border-gray-100 last:border-0">
                        <img src={item.image || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=60'} alt={item.name} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-gray-700">{item.name}</p>
                          <p className="text-sm text-gray-400">₹{item.price}/{item.priceUnit} × {item.quantity}</p>
                          <p className="text-xs text-gray-400">by {item.farmer?.name}</p>
                        </div>
                        <p className="font-bold text-forest-600 flex-shrink-0">₹{item.subtotal?.toLocaleString('en-IN')}</p>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-gray-100 pt-3 mt-2 flex justify-between font-bold">
                    <span>Total</span>
                    <span className="text-forest-600 text-xl">₹{order.totalAmount?.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 flex-wrap">
                  {['pending', 'confirmed'].includes(order.status) && (
                    <button onClick={handleCancel} disabled={cancelling}
                      className="px-5 py-2.5 border border-red-300 text-red-500 rounded-xl hover:bg-red-50 text-sm font-medium transition-colors">
                      Cancel Order
                    </button>
                  )}
                  {order.status === 'delivered' && order.disputeStatus === 'none' && (
                    <button onClick={handleDispute}
                      className="px-5 py-2.5 border border-orange-300 text-orange-500 rounded-xl hover:bg-orange-50 text-sm font-medium transition-colors">
                      Raise Dispute
                    </button>
                  )}
                  {order.items?.[0]?.farmer && (
                    <Link to={`/chat/${order.items[0].farmer._id}`}
                      className="px-5 py-2.5 bg-forest-600 text-white rounded-xl hover:bg-forest-500 text-sm font-medium transition-colors">
                      Chat with Farmer
                    </Link>
                  )}
                </div>
              </div>

              {/* Address & Payment */}
              <div className="flex flex-col gap-4">
                <div className="card p-5">
                  <h3 className="font-serif font-bold text-forest-600 mb-3">Shipping Address</h3>
                  <p className="text-sm font-semibold text-gray-700">{order.shippingAddress?.fullName}</p>
                  <p className="text-sm text-gray-500">{order.shippingAddress?.address}</p>
                  <p className="text-sm text-gray-500">{order.shippingAddress?.city}, {order.shippingAddress?.state} — {order.shippingAddress?.pincode}</p>
                  <p className="text-sm text-gray-500">{order.shippingAddress?.phone}</p>
                </div>
                <div className="card p-5">
                  <h3 className="font-serif font-bold text-forest-600 mb-3">Payment</h3>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Method</span>
                    <span className="font-medium capitalize">{order.paymentMethod}</span>
                  </div>
                  <div className="flex justify-between text-sm mt-2">
                    <span className="text-gray-500">Status</span>
                    <span className={`font-medium capitalize ${order.paymentStatus === 'paid' ? 'text-green-600' : 'text-yellow-600'}`}>{order.paymentStatus}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
