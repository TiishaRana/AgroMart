import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { userAPI } from '../services/api';
import { ShieldCheckIcon } from '@heroicons/react/24/solid';

export default function FarmersPage() {
  const [farmers, setFarmers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState('');

  useEffect(() => {
    userAPI.getFarmers({ city }).then(({ data }) => setFarmers(data.farmers || [])).finally(() => setLoading(false));
  }, [city]);

  return (
    <div className="pt-16 min-h-screen bg-cream-100">
      <div className="bg-forest-600 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-serif text-4xl font-bold mb-2">Our Farmers</h1>
          <p className="text-cream-300">Discover and connect with verified farmers across India</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-3 mb-8">
          <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Filter by city (e.g. Amritsar)..." className="input-field max-w-xs" />
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => <div key={i} className="h-52 card animate-pulse bg-gray-100" />)}
          </div>
        ) : farmers.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <div className="text-5xl mb-3">🌾</div>
            <p>No farmers found{city ? ` in ${city}` : ''}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {farmers.map((farmer) => (
              <Link key={farmer._id} to={`/farmers/${farmer._id}`} className="card p-6 hover:-translate-y-1 transition-all duration-200 block group">
                <div className="flex items-start gap-4 mb-4">
                  {farmer.avatar ? (
                    <img src={farmer.avatar} alt={farmer.name} className="w-16 h-16 rounded-2xl object-cover flex-shrink-0" />
                  ) : (
                    <div className="w-16 h-16 bg-forest-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                      {farmer.name?.charAt(0)}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <h3 className="font-serif font-bold text-forest-600 group-hover:text-forest-500 transition-colors">{farmer.name}</h3>
                      {farmer.isVerified && <ShieldCheckIcon className="w-4 h-4 text-forest-600 flex-shrink-0" />}
                    </div>
                    <p className="text-terra-500 text-sm font-medium">{farmer.farmName || 'Independent Farmer'}</p>
                    <p className="text-gray-400 text-xs flex items-center gap-1 mt-1">
                      <span>📍</span> {farmer.location?.city || 'India'}
                    </p>
                  </div>
                </div>
                {farmer.farmDescription && (
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-4">{farmer.farmDescription}</p>
                )}
                <div className="flex items-center justify-between">
                  {farmer.totalRatings > 0 ? (
                    <div className="flex items-center gap-1.5">
                      <span className="text-terra-500 text-sm">★</span>
                      <span className="text-sm font-semibold text-gray-700">{farmer.averageRating}</span>
                      <span className="text-xs text-gray-400">({farmer.totalRatings})</span>
                    </div>
                  ) : <span />}
                  <span className="text-xs text-terra-500 font-medium group-hover:underline">View Profile →</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
