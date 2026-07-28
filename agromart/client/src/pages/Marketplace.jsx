import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productAPI } from '../services/api';
import ProductCard from '../components/ui/ProductCard';
import Pagination from '../components/ui/Pagination';
import { AdjustmentsHorizontalIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';

const CATEGORIES = ['all', 'vegetables', 'fruits', 'grains', 'dairy', 'equipment', 'seeds', 'fertilizers'];
const SORT_OPTIONS = [
  { value: '-createdAt', label: 'Newest First' },
  { value: 'price', label: 'Price: Low to High' },
  { value: '-price', label: 'Price: High to Low' },
  { value: '-averageRating', label: 'Top Rated' },
  { value: '-totalSales', label: 'Best Selling' },
];

export default function Marketplace() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const [filters, setFilters] = useState({
    keyword: searchParams.get('keyword') || '',
    category: searchParams.get('category') || '',
    type: searchParams.get('type') || '',
    sort: '-createdAt',
    minPrice: '',
    maxPrice: '',
    city: '',
    isOrganic: false,
    page: 1,
  });

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = { ...filters };
      if (!params.category) delete params.category;
      if (!params.type) delete params.type;
      if (!params.keyword) delete params.keyword;
      if (!params.city) delete params.city;
      if (!params.minPrice) delete params.minPrice;
      if (!params.maxPrice) delete params.maxPrice;
      if (!params.isOrganic) delete params.isOrganic;

      const { data } = await productAPI.getAll(params);
      setProducts(data.products);
      setTotal(data.total);
      setPages(data.pages);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const setFilter = (key, val) => setFilters((f) => ({ ...f, [key]: val, page: 1 }));

  return (
    <div className="pt-16 min-h-screen bg-cream-100">
      {/* Header banner */}
      <div className="bg-forest-600 text-white py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-serif text-3xl md:text-4xl font-bold mb-2">Marketplace</h1>
          <p className="text-cream-300">
            {total > 0 ? `${total} fresh products from verified farmers` : 'Fresh from farm to you'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search bar */}
        <div className="flex gap-3 mb-6">
          <div className="relative flex-1">
            <MagnifyingGlassIcon className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={filters.keyword}
              onChange={(e) => setFilter('keyword', e.target.value)}
              placeholder="Search tomatoes, rice, tractors..."
              className="input-field pl-11"
            />
          </div>
          <select value={filters.sort} onChange={(e) => setFilter('sort', e.target.value)}
            className="input-field w-auto min-w-[160px] cursor-pointer">
            {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <button onClick={() => setFiltersOpen(!filtersOpen)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-colors ${filtersOpen ? 'bg-forest-600 text-white border-forest-600' : 'border-gray-200 text-gray-600 hover:border-forest-600 hover:text-forest-600'}`}>
            <AdjustmentsHorizontalIcon className="w-5 h-5" />
            Filters
          </button>
        </div>

        {/* Expanded filters */}
        {filtersOpen && (
          <div className="bg-white rounded-2xl shadow-card p-5 mb-6 grid grid-cols-2 md:grid-cols-4 gap-4 fade-in">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Category</label>
              <select value={filters.category} onChange={(e) => setFilter('category', e.target.value)} className="input-field text-sm capitalize">
                {CATEGORIES.map((c) => <option key={c} value={c === 'all' ? '' : c} className="capitalize">{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Type</label>
              <select value={filters.type} onChange={(e) => setFilter('type', e.target.value)} className="input-field text-sm">
                <option value="">All Types</option>
                <option value="crop">Crops</option>
                <option value="equipment">Equipment</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Min Price (₹)</label>
              <input type="number" value={filters.minPrice} onChange={(e) => setFilter('minPrice', e.target.value)} placeholder="0" className="input-field text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Max Price (₹)</label>
              <input type="number" value={filters.maxPrice} onChange={(e) => setFilter('maxPrice', e.target.value)} placeholder="Any" className="input-field text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">City</label>
              <input type="text" value={filters.city} onChange={(e) => setFilter('city', e.target.value)} placeholder="Amritsar, Delhi..." className="input-field text-sm" />
            </div>
            <div className="flex items-end">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={filters.isOrganic} onChange={(e) => setFilter('isOrganic', e.target.checked)} className="w-4 h-4 accent-forest-600 rounded" />
                <span className="text-sm font-medium text-gray-700">🌿 Organic Only</span>
              </label>
            </div>
            <div className="flex items-end">
              <button onClick={() => setFilters({ keyword: '', category: '', type: '', sort: '-createdAt', minPrice: '', maxPrice: '', city: '', isOrganic: false, page: 1 })}
                className="text-sm text-terra-500 hover:text-terra-600 font-medium">
                Clear all filters
              </button>
            </div>
          </div>
        )}

        {/* Category pills */}
        <div className="flex gap-2 flex-wrap mb-8 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter('category', cat === 'all' ? '' : cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors capitalize ${
                (cat === 'all' ? !filters.category : filters.category === cat)
                  ? 'bg-forest-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-forest-600 hover:text-white border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="card h-72 animate-pulse">
                <div className="h-44 bg-gray-200 rounded-t-2xl" />
                <div className="p-4 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                  <div className="h-4 bg-gray-200 rounded w-1/4" />
                </div>
              </div>
            ))}
          </div>
        ) : products.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((p) => <ProductCard key={p._id} product={p} />)}
            </div>
            <Pagination page={filters.page} pages={pages} onPage={(p) => setFilters((f) => ({ ...f, page: p }))} />
          </>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🌱</div>
            <h3 className="font-serif text-xl font-bold text-forest-600 mb-2">No products found</h3>
            <p className="text-gray-400">Try adjusting your filters or search terms</p>
          </div>
        )}
      </div>
    </div>
  );
}
