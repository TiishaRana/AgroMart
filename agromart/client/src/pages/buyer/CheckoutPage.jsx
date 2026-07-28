import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { orderAPI } from '../../services/api';
import DashboardSidebar from '../../components/ui/DashboardSidebar';
import toast from 'react-hot-toast';

export default function CheckoutPage() {
  const { cart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: user?.name || '',
    phone: user?.phone || '',
    address: '',
    city: user?.location?.city || '',
    state: user?.location?.state || '',
    pincode: user?.location?.pincode || '',
    paymentMethod: 'cod',
    notes: '',
  });
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!cart.items?.length) { toast.error('Your cart is empty'); return; }

    setLoading(true);
    try {
      const orderItems = cart.items.map((i) => ({
        product: i.product._id || i.product,
        quantity: i.quantity,
      }));

      const { data } = await orderAPI.create({
        items: orderItems,
        shippingAddress: {
          fullName: form.fullName,
          phone: form.phone,
          address: form.address,
          city: form.city,
          state: form.state,
          pincode: form.pincode,
        },
        paymentMethod: form.paymentMethod,
        notes: form.notes,
      });

      toast.success('Order placed successfully!');
      navigate(`/buyer/orders/${data.order._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-16 min-h-screen bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <DashboardSidebar />
          <div className="flex-1 min-w-0 fade-in">
            <h1 className="font-serif text-2xl font-bold text-forest-600 mb-6">Checkout</h1>

            <form onSubmit={handleSubmit}>
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 flex flex-col gap-6">
                  {/* Shipping */}
                  <div className="card p-6">
                    <h2 className="font-serif font-bold text-forest-600 mb-4">Shipping Address</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
                        <input value={form.fullName} onChange={set('fullName')} required className="input-field" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone *</label>
                        <input value={form.phone} onChange={set('phone')} required className="input-field" />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Address *</label>
                        <input value={form.address} onChange={set('address')} placeholder="House/Flat No., Street, Area" required className="input-field" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">City *</label>
                        <input value={form.city} onChange={set('city')} required className="input-field" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">State *</label>
                        <input value={form.state} onChange={set('state')} required className="input-field" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Pincode *</label>
                        <input value={form.pincode} onChange={set('pincode')} required className="input-field" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Notes (optional)</label>
                        <input value={form.notes} onChange={set('notes')} placeholder="Delivery instructions..." className="input-field" />
                      </div>
                    </div>
                  </div>

                  {/* Payment */}
                  <div className="card p-6">
                    <h2 className="font-serif font-bold text-forest-600 mb-4">Payment Method</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        { value: 'cod', label: '💵 Cash on Delivery', desc: 'Pay when you receive' },
                        { value: 'razorpay', label: '💳 Razorpay', desc: 'UPI, Cards, NetBanking' },
                        { value: 'upi', label: '📱 UPI', desc: 'GPay, PhonePe, Paytm' },
                      ].map((m) => (
                        <label key={m.value} className={`flex flex-col p-4 border-2 rounded-xl cursor-pointer transition-colors ${form.paymentMethod === m.value ? 'border-forest-600 bg-forest-600/5' : 'border-gray-200 hover:border-gray-300'}`}>
                          <input type="radio" name="payment" value={m.value} checked={form.paymentMethod === m.value} onChange={set('paymentMethod')} className="hidden" />
                          <span className="font-semibold text-sm text-gray-700">{m.label}</span>
                          <span className="text-xs text-gray-400 mt-0.5">{m.desc}</span>
                          {form.paymentMethod === m.value && m.value !== 'cod' && (
                            <span className="text-xs text-terra-500 mt-2 font-medium">* Integration coming soon</span>
                          )}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Order summary */}
                <div>
                  <div className="card p-6 sticky top-20">
                    <h2 className="font-serif font-bold text-forest-600 mb-4">Order Summary</h2>
                    <div className="flex flex-col gap-3 mb-4">
                      {cart.items?.map((item) => (
                        <div key={item._id} className="flex items-center gap-2">
                          <img src={item.product?.images?.[0] || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=40'} alt={item.product?.name} className="w-9 h-9 rounded-lg object-cover flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium text-gray-700 truncate">{item.product?.name}</p>
                            <p className="text-xs text-gray-400">× {item.quantity}</p>
                          </div>
                          <p className="text-sm font-semibold text-forest-600 flex-shrink-0">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-gray-100 pt-3 mb-5">
                      <div className="flex justify-between text-sm mb-2"><span className="text-gray-500">Subtotal</span><span>₹{cart.totalAmount?.toLocaleString('en-IN')}</span></div>
                      <div className="flex justify-between text-sm mb-2"><span className="text-gray-500">Delivery</span><span className="text-green-600">Free</span></div>
                      <div className="flex justify-between font-bold mt-3"><span>Total</span><span className="text-forest-600 text-lg">₹{cart.totalAmount?.toLocaleString('en-IN')}</span></div>
                    </div>
                    <button type="submit" disabled={loading || !cart.items?.length} className="btn-primary w-full justify-center">
                      {loading ? (
                        <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Placing Order...</>
                      ) : `Place Order — ₹${cart.totalAmount?.toLocaleString('en-IN')}`}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
