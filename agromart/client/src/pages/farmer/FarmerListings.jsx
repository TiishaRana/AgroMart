import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productAPI } from '../../services/api';
import DashboardSidebar from '../../components/ui/DashboardSidebar';
import toast from 'react-hot-toast';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=80&q=60';

export default function FarmerListings() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productAPI.getMy()
      .then(({ data }) => setProducts(data.products))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this listing?')) return;
    try {
      await productAPI.delete(id);
      setProducts(products.filter((p) => p._id !== id));
      toast.success('Listing deleted');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete');
    }
  };

  return (
    <div className="pt-16 min-h-screen bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <DashboardSidebar />
          <div className="flex-1 min-w-0 fade-in">
            <div className="flex items-center justify-between mb-6">
              <h1 className="font-serif text-2xl font-bold text-forest-600">My Listings</h1>
              <Link to="/farmer/listings/add" className="btn-primary text-sm py-2.5">+ Add Product</Link>
            </div>

            {loading ? (
              <div className="card p-6"><div className="animate-pulse space-y-4">{[...Array(4)].map((_, i) => <div key={i} className="h-16 bg-gray-100 rounded-xl" />)}</div></div>
            ) : products.length === 0 ? (
              <div className="card p-12 text-center">
                <div className="text-5xl mb-4">🌱</div>
                <h3 className="font-serif text-xl font-bold text-forest-600 mb-2">No listings yet</h3>
                <p className="text-gray-400 mb-6">Start selling your produce by adding your first listing.</p>
                <Link to="/farmer/listings/add" className="btn-primary justify-center">Add Your First Listing</Link>
              </div>
            ) : (
              <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-cream-100 border-b border-gray-100">
                        <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Product</th>
                        <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Category</th>
                        <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Price</th>
                        <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Stock</th>
                        <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Sales</th>
                        <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
                        <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((p) => (
                        <tr key={p._id} className="border-b border-gray-50 hover:bg-cream-50 transition-colors">
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <img src={p.images?.[0] || PLACEHOLDER} alt={p.name} className="w-10 h-10 rounded-xl object-cover flex-shrink-0" />
                              <div>
                                <p className="text-sm font-semibold text-gray-700">{p.name}</p>
                                <p className="text-xs text-gray-400">{p.type}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-5 py-4"><span className="text-sm capitalize text-gray-600">{p.category}</span></td>
                          <td className="px-5 py-4"><span className="text-sm font-semibold text-forest-600">₹{p.price}/{p.priceUnit}</span></td>
                          <td className="px-5 py-4"><span className="text-sm text-gray-600">{p.quantity} {p.quantityUnit}</span></td>
                          <td className="px-5 py-4"><span className="text-sm text-gray-600">{p.totalSales || 0}</span></td>
                          <td className="px-5 py-4">
                            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${p.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                              {p.isActive ? 'Active' : 'Inactive'}
                            </span>
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-2">
                              <Link to={`/farmer/listings/edit/${p._id}`}
                                className="text-xs px-3 py-1.5 border border-forest-600 text-forest-600 rounded-lg hover:bg-forest-600 hover:text-white transition-colors">
                                Edit
                              </Link>
                              <button onClick={() => handleDelete(p._id)}
                                className="text-xs px-3 py-1.5 border border-red-300 text-red-500 rounded-lg hover:bg-red-50 transition-colors">
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
