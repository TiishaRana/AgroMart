import { useEffect, useState } from 'react';
import { adminAPI, productAPI } from '../../services/api';
import DashboardSidebar from '../../components/ui/DashboardSidebar';
import toast from 'react-hot-toast';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    setLoading(true);
    adminAPI.getProducts({ search }).then(({ data }) => {
      setProducts(data.products);
      setTotal(data.total);
    }).finally(() => setLoading(false));
  }, [search]);

  const handleFeature = async (id) => {
    try {
      const { data } = await adminAPI.toggleFeatured(id);
      setProducts(products.map((p) => (p._id === id ? data.product : p)));
      toast.success(data.product.isFeatured ? 'Product featured!' : 'Removed from featured');
    } catch { toast.error('Failed'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await productAPI.delete(id);
      setProducts(products.filter((p) => p._id !== id));
      toast.success('Product deleted');
    } catch { toast.error('Failed to delete'); }
  };

  return (
    <div className="pt-16 min-h-screen bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <DashboardSidebar />
          <div className="flex-1 min-w-0 fade-in">
            <div className="flex items-center justify-between mb-6">
              <h1 className="font-serif text-2xl font-bold text-forest-600">Products ({total})</h1>
            </div>

            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." className="input-field mb-4" />

            <div className="card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-cream-100 border-b border-gray-100">
                      {['Product', 'Farmer', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map((h) => (
                        <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      [...Array(5)].map((_, i) => <tr key={i}><td colSpan={7}><div className="m-4 h-8 bg-gray-100 rounded-xl animate-pulse" /></td></tr>)
                    ) : products.length === 0 ? (
                      <tr><td colSpan={7} className="px-5 py-12 text-center text-gray-400">No products found</td></tr>
                    ) : (
                      products.map((p) => (
                        <tr key={p._id} className="border-b border-gray-50 hover:bg-cream-50 transition-colors">
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <img src={p.images?.[0] || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=40'} alt={p.name} className="w-10 h-10 rounded-xl object-cover flex-shrink-0" />
                              <p className="text-sm font-medium text-gray-700 max-w-[140px] truncate">{p.name}</p>
                            </div>
                          </td>
                          <td className="px-5 py-4"><span className="text-xs text-gray-600">{p.farmer?.name}</span></td>
                          <td className="px-5 py-4"><span className="text-xs capitalize text-gray-600">{p.category}</span></td>
                          <td className="px-5 py-4"><span className="text-sm font-semibold text-forest-600">₹{p.price}/{p.priceUnit}</span></td>
                          <td className="px-5 py-4"><span className="text-xs text-gray-600">{p.quantity} {p.quantityUnit}</span></td>
                          <td className="px-5 py-4">
                            <div className="flex gap-1">
                              <span className={`text-xs px-2 py-0.5 rounded-full ${p.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>{p.isActive ? 'Active' : 'Off'}</span>
                              {p.isFeatured && <span className="text-xs bg-terra-500/10 text-terra-600 px-2 py-0.5 rounded-full">Featured</span>}
                            </div>
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex gap-2">
                              <button onClick={() => handleFeature(p._id)}
                                className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${p.isFeatured ? 'border-gray-300 text-gray-500 hover:bg-gray-50' : 'border-terra-400 text-terra-500 hover:bg-terra-50'}`}>
                                {p.isFeatured ? 'Unfeature' : '⭐ Feature'}
                              </button>
                              <button onClick={() => handleDelete(p._id)}
                                className="text-xs px-3 py-1.5 rounded-lg border border-red-300 text-red-500 hover:bg-red-50 transition-colors">
                                Delete
                              </button>
                            </div>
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
