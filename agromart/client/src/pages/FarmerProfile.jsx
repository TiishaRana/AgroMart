import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { userAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import ProductCard from '../components/ui/ProductCard';
import { ShieldCheckIcon, ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline';

export default function FarmerProfile() {
  const { id } = useParams();
  const { user } = useAuth();
  const [farmer, setFarmer] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    userAPI.getFarmer(id)
      .then(({ data }) => { setFarmer(data.farmer); setProducts(data.products); })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="pt-20 flex items-center justify-center min-h-screen"><div className="w-10 h-10 border-4 border-forest-600 border-t-terra-500 rounded-full animate-spin" /></div>;
  if (!farmer) return <div className="pt-20 text-center text-gray-400">Farmer not found</div>;

  return (
    <div className="pt-16 min-h-screen bg-cream-100">
      {/* Hero */}
      <div className="bg-forest-600 text-white py-12 px-4">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-6">
          {farmer.avatar ? (
            <img src={farmer.avatar} alt={farmer.name} className="w-24 h-24 rounded-3xl object-cover border-4 border-terra-400" />
          ) : (
            <div className="w-24 h-24 bg-terra-500 rounded-3xl flex items-center justify-center text-white font-bold text-3xl">
              {farmer.name?.charAt(0)}
            </div>
          )}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h1 className="font-serif text-3xl font-bold">{farmer.name}</h1>
              {farmer.isVerified && <ShieldCheckIcon className="w-6 h-6 text-terra-400" />}
            </div>
            <p className="text-terra-400 font-semibold text-lg">{farmer.farmName || 'Independent Farmer'}</p>
            <p className="text-cream-300 text-sm flex items-center gap-1 mt-1">
              📍 {farmer.location?.city}, {farmer.location?.state}
            </p>
            {farmer.totalRatings > 0 && (
              <div className="flex items-center gap-2 mt-2">
                <span className="text-terra-400">★ {farmer.averageRating}</span>
                <span className="text-cream-300 text-sm">({farmer.totalRatings} reviews)</span>
              </div>
            )}
          </div>
          {user && user._id !== id && (
            <Link to={`/chat/${id}`}
              className="flex items-center gap-2 bg-terra-500 hover:bg-terra-600 text-white px-5 py-3 rounded-xl font-semibold transition-colors">
              <ChatBubbleLeftRightIcon className="w-5 h-5" />
              Chat
            </Link>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {farmer.farmDescription && (
          <div className="card p-6 mb-8">
            <h2 className="font-serif font-bold text-forest-600 mb-3">About the Farm</h2>
            <p className="text-gray-600 leading-relaxed">{farmer.farmDescription}</p>
            {farmer.farmSize && <p className="text-gray-500 text-sm mt-2">🌾 Farm size: {farmer.farmSize}</p>}
          </div>
        )}

        <h2 className="font-serif text-2xl font-bold text-forest-600 mb-6">Products ({products.length})</h2>
        {products.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <div className="text-5xl mb-3">🌱</div>
            <p>No products listed yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}
