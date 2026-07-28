import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { productAPI, reviewAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import StarRating from '../components/ui/StarRating';
import toast from 'react-hot-toast';
import { ShieldCheckIcon, ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80';

export default function ProductDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const { addToCart, cartLoading } = useCart();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [reviewForm, setReviewForm] = useState({ rating: 5, title: '', comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    Promise.all([productAPI.getOne(id), reviewAPI.getProduct(id)])
      .then(([p, r]) => {
        setProduct(p.data.product);
        setReviews(r.data.reviews);
      })
      .catch(() => navigate('/marketplace'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleAddToCart = () => {
    if (!user) { navigate('/login'); return; }
    addToCart(product._id, qty);
  };

  const handleReview = async (e) => {
    e.preventDefault();
    setSubmittingReview(true);
    try {
      const { data } = await reviewAPI.createProduct(id, reviewForm);
      setReviews([data.review, ...reviews]);
      toast.success('Review submitted!');
      setReviewForm({ rating: 5, title: '', comment: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) return (
    <div className="pt-20 min-h-screen flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-forest-600 border-t-terra-500 rounded-full animate-spin" />
    </div>
  );

  if (!product) return null;
  const images = product.images?.length ? product.images : [PLACEHOLDER];

  return (
    <div className="pt-16 min-h-screen bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-400 mb-6 flex items-center gap-2">
          <Link to="/marketplace" className="hover:text-forest-600 transition-colors">Marketplace</Link>
          <span>/</span>
          <span className="capitalize text-gray-600">{product.category}</span>
          <span>/</span>
          <span className="text-forest-600 font-medium">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-10 mb-12">
          {/* Images */}
          <div>
            <div className="rounded-3xl overflow-hidden h-96 mb-3 bg-white shadow-card">
              <img src={images[activeImg]} alt={product.name} className="w-full h-full object-cover" onError={(e) => { e.target.src = PLACEHOLDER; }} />
            </div>
            {images.length > 1 && (
              <div className="flex gap-2">
                {images.map((img, i) => (
                  <button key={i} onClick={() => setActiveImg(i)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-colors ${i === activeImg ? 'border-forest-600' : 'border-transparent'}`}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <div className="flex flex-wrap gap-2 mb-3">
              {product.isOrganic && <span className="badge-organic">🌿 Organic</span>}
              {product.isFeatured && <span className="bg-terra-500/10 text-terra-600 text-xs font-semibold px-2.5 py-1 rounded-full">⭐ Featured</span>}
              <span className="bg-gray-100 text-gray-600 text-xs font-medium px-2.5 py-1 rounded-full capitalize">{product.category}</span>
            </div>

            <h1 className="font-serif text-3xl font-bold text-forest-600 mb-2">{product.name}</h1>

            {product.totalRatings > 0 && (
              <div className="flex items-center gap-2 mb-4">
                <StarRating rating={Math.round(product.averageRating)} readonly size="sm" />
                <span className="text-gray-600 text-sm font-medium">{product.averageRating}</span>
                <span className="text-gray-400 text-sm">({product.totalRatings} reviews)</span>
              </div>
            )}

            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-4xl font-bold text-forest-600">₹{product.price}</span>
              <span className="text-gray-400 text-lg">/{product.priceUnit}</span>
            </div>

            <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>

            {/* Meta info */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {[
                ['Available', `${product.quantity} ${product.quantityUnit}`],
                ['Min. Order', `${product.minimumOrder} ${product.quantityUnit}`],
                ...(product.harvestDate ? [['Harvest', new Date(product.harvestDate).toLocaleDateString('en-IN')]] : []),
                ...(product.location?.city ? [['Location', `${product.location.city}, ${product.location.state}`]] : []),
              ].map(([k, v]) => (
                <div key={k} className="bg-cream-100 rounded-xl p-3">
                  <p className="text-xs text-gray-400">{k}</p>
                  <p className="text-sm font-semibold text-forest-600">{v}</p>
                </div>
              ))}
            </div>

            {/* Quantity + Cart */}
            {user?.role === 'buyer' && product.quantity > 0 && (
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                  <button onClick={() => setQty(Math.max(product.minimumOrder || 1, qty - 1))}
                    className="px-4 py-3 text-gray-600 hover:bg-gray-50 font-medium">−</button>
                  <span className="px-4 py-3 font-semibold text-forest-600 min-w-[48px] text-center">{qty}</span>
                  <button onClick={() => setQty(Math.min(product.quantity, qty + 1))}
                    className="px-4 py-3 text-gray-600 hover:bg-gray-50 font-medium">+</button>
                </div>
                <button onClick={handleAddToCart} disabled={cartLoading}
                  className="btn-primary flex-1 justify-center">
                  Add to Cart — ₹{(product.price * qty).toLocaleString('en-IN')}
                </button>
              </div>
            )}

            {/* Farmer info */}
            {product.farmer && (
              <div className="card p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {product.farmer.avatar ? (
                    <img src={product.farmer.avatar} alt={product.farmer.name} className="w-11 h-11 rounded-full object-cover" />
                  ) : (
                    <div className="w-11 h-11 bg-forest-600 rounded-full flex items-center justify-center text-white font-bold">
                      {product.farmer.name?.charAt(0)}
                    </div>
                  )}
                  <div>
                    <div className="flex items-center gap-1">
                      <p className="font-semibold text-forest-600 text-sm">{product.farmer.name}</p>
                      {product.farmer.isVerified && <ShieldCheckIcon className="w-4 h-4 text-forest-600" />}
                    </div>
                    <p className="text-gray-400 text-xs">{product.farmer.farmName || 'Independent Farmer'}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Link to={`/farmers/${product.farmer._id}`} className="text-xs px-3 py-1.5 border border-forest-600 text-forest-600 rounded-lg hover:bg-forest-600 hover:text-white transition-colors">
                    View Profile
                  </Link>
                  {user && user._id !== product.farmer._id && (
                    <Link to={`/chat/${product.farmer._id}`} className="text-xs px-3 py-1.5 bg-terra-500 text-white rounded-lg hover:bg-terra-600 transition-colors flex items-center gap-1">
                      <ChatBubbleLeftRightIcon className="w-3.5 h-3.5" /> Chat
                    </Link>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Reviews */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Review form */}
          {user?.role === 'buyer' && (
            <div className="bg-white rounded-3xl p-6 shadow-card">
              <h3 className="font-serif text-xl font-bold text-forest-600 mb-4">Write a Review</h3>
              <form onSubmit={handleReview} className="flex flex-col gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Your Rating</label>
                  <StarRating rating={reviewForm.rating} onRate={(r) => setReviewForm({ ...reviewForm, rating: r })} />
                </div>
                <input type="text" value={reviewForm.title} onChange={(e) => setReviewForm({ ...reviewForm, title: e.target.value })}
                  placeholder="Review title (optional)" className="input-field" />
                <textarea value={reviewForm.comment} onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                  placeholder="Share your experience with this product..." rows={3} required className="input-field resize-none" />
                <button type="submit" disabled={submittingReview} className="btn-primary justify-center">
                  {submittingReview ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            </div>
          )}

          {/* Reviews list */}
          <div>
            <h3 className="font-serif text-xl font-bold text-forest-600 mb-4">
              Reviews ({reviews.length})
            </h3>
            <div className="flex flex-col gap-4 max-h-96 overflow-y-auto pr-1">
              {reviews.map((r) => (
                <div key={r._id} className="bg-white rounded-2xl p-4 shadow-card">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {r.reviewer?.avatar ? (
                        <img src={r.reviewer.avatar} alt={r.reviewer.name} className="w-8 h-8 rounded-full object-cover" />
                      ) : (
                        <div className="w-8 h-8 bg-forest-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                          {r.reviewer?.name?.charAt(0)}
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-semibold text-forest-600">{r.reviewer?.name}</p>
                        {r.isVerifiedPurchase && <span className="text-xs text-green-600 font-medium">✓ Verified Purchase</span>}
                      </div>
                    </div>
                    <StarRating rating={r.rating} readonly size="sm" />
                  </div>
                  {r.title && <p className="font-semibold text-gray-700 text-sm mb-1">{r.title}</p>}
                  <p className="text-gray-600 text-sm">{r.comment}</p>
                </div>
              ))}
              {reviews.length === 0 && (
                <p className="text-gray-400 text-sm text-center py-8">No reviews yet. Be the first!</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
