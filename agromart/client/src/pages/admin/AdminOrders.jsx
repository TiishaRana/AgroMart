import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { adminAPI } from '../../services/api';
import DashboardSidebar from '../../components/ui/DashboardSidebar';
import toast from 'react-hot-toast';

export default function AdminOrders() {
  const [searchParams] = useSearchParams();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState(searchParams.get('status') || '');

  useEffect(() => {
    setLoading(true);
    adminAPI.getOrders({ status }).then(({ data }) => setOrders(data.orders)).finally(() => setLoading(false));
  }, [status]);

  const handleResolve = async (id) => {
    const notes = window.prompt('Resolution notes (optional):');
    try {
      const { data } = await adminAPI.resolveDispute(id, { resolution: 'delivered', notes: notes || '' });
      setOrders(orders.map((o) => (o._id === id ? data.order : o)));
      toast.success('Dispute resolved');
    } catch { toast.error('Failed to resolve'); }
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

  return (
    <div className="pt-16 min-h-screen bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <DashboardSidebar />
          <div className="flex-1 min-w-0 fade-in">
            <h1 className="font-serif text-2xl font-bold text-forest-600 mb-6">All Orders</h1>

            <div className="flex gap-2 flex-wrap mb-5">
              {['all', 'pending', 'delivered', 'cancelled', 'disputed'].map((s) => (
                <button key={s} onClick={() => setStatus(s === 'all' ? '' : s)}
                  className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition-colors ${(s === 'all' ? !status : status === s) ? 'bg-forest-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
                  {s}
                </button>
              ))}
            </div>

            <div className="card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-cream-100 border-b border-gray-100">
                      {['Order', 'Buyer', 'Amount', 'Date', 'Status', 'Actions'].map((h) => (
                        <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      [...Array(5)].map((_, i) => <tr key={i}><td colSpan={6}><div className="m-4 h-8 bg-gray-100 rounded-xl animate-pulse" /></td></tr>)
                    ) : orders.length === 0 ? (
                      <tr><td colSpan={6} className="text-center py-12 text-gray-400">No orders found</td></tr>
                    ) : (
                      orders.map((o) => (
                        <tr key={o._id} className="border-b border-gray-50 hover:bg-cream-50 transition-colors">
                          <td className="px-5 py-4">
                            <p className="text-sm font-semibold text-forest-600">#{o._id.slice(-6).toUpperCase()}</p>
                            <p className="text-xs text-gray-400">{o.items?.length} item{o.items?.length !== 1 ? 's' : ''}</p>
                          </td>
                          <td className="px-5 py-4">
                            <p className="text-sm text-gray-700">{o.buyer?.name}</p>
                            <p className="text-xs text-gray-400">{o.buyer?.email}</p>
                          </td>
                          <td className="px-5 py-4"><span className="font-bold text-forest-600">₹{o.totalAmount?.toLocaleString('en-IN')}</span></td>
                          <td className="px-5 py-4"><span className="text-xs text-gray-500">{new Date(o.createdAt).toLocaleDateString('en-IN')}</span></td>
                          <td className="px-5 py-4">
                            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${statusColor(o.status)}`}>{o.status}</span>
                            {o.disputeStatus === 'open' && <span className="block text-xs text-red-500 mt-0.5">🔴 Dispute open</span>}
                          </td>
                          <td className="px-5 py-4">
                            {o.status === 'disputed' && (
                              <button onClick={() => handleResolve(o._id)}
                                className="text-xs px-3 py-1.5 bg-terra-500 text-white rounded-lg hover:bg-terra-600 transition-colors">
                                Resolve
                              </button>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
