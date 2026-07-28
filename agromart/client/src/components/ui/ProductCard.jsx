import { Link } from 'react-router-dom';
import { ShoppingCartIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&q=80';

export default function ProductCard({ product }) {
  const { user } = useAuth();
  const { addToCart, cartLoading } = useCart();

  const image = product.images?.[0] || PLACEHOLDER;
  const farmerName = product.farmer?.name || 'Local Farmer';

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (!user) { window.location.href = '/login'; return; }
    addToCart(product._id, 1);
  };

  return (
    <Link
      to={`/marketplace/${product._id}`}
      className="card group block overflow-hidden hover:-translate-y-1 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden rounded-t-2xl">
        <img
          src={image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => { e.target.src = PLACEHOLDER; }}
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {product.isOrganic && (
            <span className="badge-organic">🌿 Organic</span>
          )}
          {product.isFeatured && (
            <span className="bg-terra-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full">⭐ Featured</span>
          )}
          {product.type === 'equipment' && (
            <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-0.5 rounded-full">🔧 Equipment</span>
          )}
        </div>
        {/* Category chip */}
        <div className="absolute top-3 right-3">
          <span className="bg-black/30 backdrop-blur-sm text-white text-xs px-2 py-0.5 rounded-full capitalize">
            {product.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-serif font-semibold text-forest-600 text-base leading-tight mb-1 truncate">
          {product.name}
        </h3>

        {/* Farmer */}
        <div className="flex items-center gap-1.5 mb-3">
          <span className="text-gray-400 text-xs">by</span>
          <span className="text-gray-600 text-xs font-medium">{farmerName}</span>
          {product.farmer?.isVerified && (
            <ShieldCheckIcon className="w-3.5 h-3.5 text-forest-600" />
          )}
        </div>

        {/* Price & Cart */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-forest-600 font-bold text-lg">₹{product.price}</span>
            <span className="text-gray-400 text-xs ml-1">/{product.priceUnit}</span>
          </div>

          {user?.role === 'buyer' && (
            <button
              onClick={handleAddToCart}
              disabled={cartLoading || product.quantity === 0}
              className="w-9 h-9 bg-terra-500 hover:bg-terra-600 disabled:bg-gray-200 text-white rounded-xl flex items-center justify-center transition-colors flex-shrink-0"
              title="Add to cart"
            >
              <ShoppingCartIcon className="w-4.5 h-4.5" />
            </button>
          )}
        </div>

        {/* Stock indicator */}
        {product.quantity < 20 && product.quantity > 0 && (
          <p className="text-orange-500 text-xs mt-2 font-medium">⚡ Only {product.quantity} {product.quantityUnit} left</p>
        )}
        {product.quantity === 0 && (
          <p className="text-red-500 text-xs mt-2 font-medium">Out of stock</p>
        )}

        {/* Rating */}
        {product.totalRatings > 0 && (
          <div className="flex items-center gap-1 mt-2">
            <span className="text-terra-500 text-xs">★</span>
            <span className="text-gray-600 text-xs font-medium">{product.averageRating}</span>
            <span className="text-gray-400 text-xs">({product.totalRatings})</span>
          </div>
        )}
      </div>
    </Link>
  );
}
