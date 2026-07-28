import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { productAPI } from '../../services/api';
import DashboardSidebar from '../../components/ui/DashboardSidebar';
import toast from 'react-hot-toast';

const CATEGORIES = ['vegetables', 'fruits', 'grains', 'dairy', 'equipment', 'seeds', 'fertilizers', 'other'];
const UNITS = ['kg', 'quintal', 'ton', 'piece', 'dozen', 'liter', 'day'];

export default function AddProduct() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', description: '', category: 'vegetables', type: 'crop',
    price: '', priceUnit: 'kg', quantity: '', quantityUnit: 'kg',
    minimumOrder: 1, harvestDate: '', isOrganic: false, isRental: false,
    rentalPricePerDay: '', city: '', state: '', tags: '',
  });
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const handleImages = (e) => {
    const files = Array.from(e.target.files).slice(0, 5);
    setImages(files);
    setPreviews(files.map((f) => URL.createObjectURL(f)));
  };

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

      await productAPI.create(fd);
      toast.success('Listing created successfully!');
      navigate('/farmer/listings');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create listing');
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
            <h1 className="font-serif text-2xl font-bold text-forest-600 mb-6">Add New Listing</h1>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6">
              {/* Basic info */}
              <div className="card p-6">
                <h2 className="font-serif font-bold text-forest-600 mb-4">Basic Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Product Name *</label>
                    <input value={form.name} onChange={set('name')} placeholder="e.g. Organic Tomatoes" required className="input-field" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Description *</label>
                    <textarea value={form.description} onChange={set('description')} rows={3} required placeholder="Describe your product, farming method, quality..." className="input-field resize-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Type</label>
                    <select value={form.type} onChange={set('type')} className="input-field">
                      <option value="crop">Crop / Produce</option>
                      <option value="equipment">Farm Equipment</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Category</label>
                    <select value={form.category} onChange={set('category')} className="input-field capitalize">
                      {CATEGORIES.map((c) => <option key={c} value={c} className="capitalize">{c}</option>)}
                    </select>
                  </div>
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={form.isOrganic} onChange={set('isOrganic')} className="w-4 h-4 accent-forest-600 rounded" />
                      <span className="text-sm font-medium text-gray-700">🌿 Organic</span>
                    </label>
                    {form.type === 'equipment' && (
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" checked={form.isRental} onChange={set('isRental')} className="w-4 h-4 accent-forest-600 rounded" />
                        <span className="text-sm font-medium text-gray-700">🔑 Available for Rental</span>
                      </label>
                    )}
                  </div>
                </div>
              </div>

              {/* Pricing & stock */}
              <div className="card p-6">
                <h2 className="font-serif font-bold text-forest-600 mb-4">Pricing & Availability</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Price (₹) *</label>
                    <input type="number" value={form.price} onChange={set('price')} min="0" required placeholder="45" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Per Unit</label>
                    <select value={form.priceUnit} onChange={set('priceUnit')} className="input-field">
                      {UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Min. Order</label>
                    <input type="number" value={form.minimumOrder} onChange={set('minimumOrder')} min="1" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Quantity Available *</label>
                    <input type="number" value={form.quantity} onChange={set('quantity')} min="0" required placeholder="500" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Quantity Unit</label>
                    <select value={form.quantityUnit} onChange={set('quantityUnit')} className="input-field">
                      {UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Harvest Date</label>
                    <input type="date" value={form.harvestDate} onChange={set('harvestDate')} className="input-field" />
                  </div>
                </div>
              </div>

              {/* Location & tags */}
              <div className="card p-6">
                <h2 className="font-serif font-bold text-forest-600 mb-4">Location & Tags</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">City</label>
                    <input value={form.city} onChange={set('city')} placeholder="Amritsar" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">State</label>
                    <input value={form.state} onChange={set('state')} placeholder="Punjab" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Tags (comma separated)</label>
                    <input value={form.tags} onChange={set('tags')} placeholder="organic, fresh, seasonal" className="input-field" />
                  </div>
                </div>
              </div>

              {/* Images */}
              <div className="card p-6">
                <h2 className="font-serif font-bold text-forest-600 mb-4">Product Images (up to 5)</h2>
                <input type="file" accept="image/*" multiple onChange={handleImages} className="hidden" id="product-images" />
                <label htmlFor="product-images" className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-2xl h-32 cursor-pointer hover:border-forest-600 transition-colors bg-cream-50">
                  <span className="text-3xl mb-2">📷</span>
                  <span className="text-sm text-gray-500">Click to upload images</span>
                  <span className="text-xs text-gray-400">JPG, PNG, WebP — max 5MB each</span>
                </label>
                {previews.length > 0 && (
                  <div className="flex gap-3 mt-4 flex-wrap">
                    {previews.map((p, i) => (
                      <img key={i} src={p} alt="" className="w-20 h-20 rounded-xl object-cover border-2 border-forest-600/20" />
                    ))}
                  </div>
                )}
              </div>

              {/* Submit */}
              <div className="flex gap-3">
                <button type="submit" disabled={loading} className="btn-primary px-10">
                  {loading ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Publishing...</> : '🌾 Publish Listing'}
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
