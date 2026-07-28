import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { productAPI } from '../../services/api';
import DashboardSidebar from '../../components/ui/DashboardSidebar';
import toast from 'react-hot-toast';

const CATEGORIES = ['vegetables', 'fruits', 'grains', 'dairy', 'equipment', 'seeds', 'fertilizers', 'other'];
const UNITS = ['kg', 'quintal', 'ton', 'piece', 'dozen', 'liter', 'day'];

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    productAPI.getOne(id).then(({ data }) => {
      const p = data.product;
      setForm({
        name: p.name, description: p.description, category: p.category, type: p.type,
        price: p.price, priceUnit: p.priceUnit, quantity: p.quantity, quantityUnit: p.quantityUnit,
        minimumOrder: p.minimumOrder, harvestDate: p.harvestDate?.split('T')[0] || '',
        isOrganic: p.isOrganic, isRental: p.isRental, isActive: p.isActive,
        city: p.location?.city || '', state: p.location?.state || '',
        tags: (p.tags || []).join(', '),
      });
    }).catch(() => navigate('/farmer/listings'));
  }, [id, navigate]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => {
        if (k === 'tags') { v.split(',').map(t => t.trim()).filter(Boolean).forEach(t => fd.append('tags', t)); }
        else fd.append(k, v);
      });
      images.forEach((img) => fd.append('images', img));
      await productAPI.update(id, fd);
      toast.success('Listing updated!');
      navigate('/farmer/listings');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  if (!form) return <div className="pt-20 flex items-center justify-center min-h-screen"><div className="w-10 h-10 border-4 border-forest-600 border-t-terra-500 rounded-full animate-spin" /></div>;

  return (
    <div className="pt-16 min-h-screen bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <DashboardSidebar />
          <div className="flex-1 min-w-0 fade-in">
            <h1 className="font-serif text-2xl font-bold text-forest-600 mb-6">Edit Listing</h1>
            <form onSubmit={handleSubmit} className="grid gap-6">
              <div className="card p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Product Name</label>
                  <input value={form.name} onChange={set('name')} required className="input-field" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                  <textarea value={form.description} onChange={set('description')} rows={3} required className="input-field resize-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Category</label>
                  <select value={form.category} onChange={set('category')} className="input-field capitalize">
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Price (₹)</label>
                  <input type="number" value={form.price} onChange={set('price')} min="0" required className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Price Unit</label>
                  <select value={form.priceUnit} onChange={set('priceUnit')} className="input-field">
                    {UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Quantity</label>
                  <input type="number" value={form.quantity} onChange={set('quantity')} min="0" required className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">City</label>
                  <input value={form.city} onChange={set('city')} className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">State</label>
                  <input value={form.state} onChange={set('state')} className="input-field" />
                </div>
                <div className="sm:col-span-2 flex flex-wrap gap-4">
                  {[['isOrganic', '🌿 Organic'], ['isActive', '✅ Active Listing']].map(([k, label]) => (
                    <label key={k} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={form[k]} onChange={set(k)} className="w-4 h-4 accent-forest-600 rounded" />
                      <span className="text-sm font-medium text-gray-700">{label}</span>
                    </label>
                  ))}
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Add New Images</label>
                  <input type="file" accept="image/*" multiple onChange={(e) => setImages(Array.from(e.target.files).slice(0, 5))} className="input-field" />
                </div>
              </div>

              <div className="flex gap-3">
                <button type="submit" disabled={loading} className="btn-primary">
                  {loading ? 'Saving...' : '💾 Save Changes'}
                </button>
                <button type="button" onClick={() => navigate('/farmer/listings')}
                  className="px-6 py-3 rounded-full border border-gray-200 text-gray-600 hover:border-gray-400 transition-colors font-medium text-sm">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
