import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import DashboardSidebar from '../../components/ui/DashboardSidebar';
import { TrashIcon } from '@heroicons/react/24/outline';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=80&q=60';

export default function CartPage() {
  const { cart, updateItem, removeItem, clearCart, cartLoading } = useCart();

  return (
    <div className="pt-16 min-h-screen bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <DashboardSidebar />
          <div className="flex-1 min-w-0 fade-in">
            <div className="flex items-center justify-between mb-6">
              <h1 className="font-serif text-2xl font-bold text-forest-600">My Cart ({cart.items?.length || 0} items)</h1>
              {cart.items?.length > 0 && (
                <button onClick={clearCart} className="text-sm text-red-500 hover:text-red-600 font-medium">Clear All</button>
              )}
            </div>

            {!cart.items?.length ? (
              <div className="card p-12 text-center">
                <div className="text-6xl mb-4">🛒</div>
                <h3 className="font-serif text-xl font-bold text-forest-600 mb-2">Your cart is empty</h3>
                <p className="text-gray-400 mb-6">Discover fresh produce from verified farmers</p>
                <Link to="/marketplace" className="btn-primary justify-center">Browse Marketplace</Link>
              </div>
            ) : (
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Cart items */}
                <div className="lg:col-span-2 flex flex-col gap-4">
                  {cart.items.map((item) => {
                    const product = item.product;
                    if (!product) return null;
                    return (
                      <div key={item._id} className="card p-4 flex items-center gap-4">
                        <Link to={`/marketplace/${product._id}`}>
                          <img src={product.images?.[0] || PLACEHOLDER} alt={product.name} className="w-20 h-20 rounded-2xl object-cover flex-shrink-0 hover:opacity-90 transition-opacity" />
                        </Link>
                        <div className="flex-1 min-w-0">
                          <Link to={`/marketplace/${product._id}`} className="font-serif font-semibold text-forest-600 hover:underline line-clamp-1">
                            {product.name}
                          </Link>
                          <p className="text-gray-400 text-sm">₹{product.price}/{product.priceUnit}</p>
                          {/* Quantity control */}
                          <div className="flex items-center gap-2 mt-2">
                            <button onClick={() => updateItem(product._id, Math.max(1, item.quantity - 1))}
                              disabled={cartLoading} className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:border-forest-600 text-gray-600 transition-colors text-sm font-medium">
                              −
                            </button>
                            <span className="w-8 text-center text-sm font-semibold text-forest-600">{item.quantity}</span>
                            <button onClick={() => updateItem(product._id, Math.min(product.quantity, item.quantity + 1))}
                              disabled={cartLoading} className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:border-forest-600 text-gray-600 transition-colors text-sm font-medium">
                              +
                            </button>
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="font-bold text-forest-600 text-lg">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                          <button onClick={() => removeItem(product._id)} className="mt-2 text-red-400 hover:text-red-600 transition-colors">
                            <TrashIcon className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Summary */}
                <div>
                  <div className="card p-6 sticky top-20">
                    <h2 className="font-serif font-bold text-forest-600 mb-4">Order Summary</h2>
                    <div className="flex flex-col gap-3 mb-4 text-sm">
                      <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span className="font-medium">₹{cart.totalAmount?.toLocaleString('en-IN')}</span></div>
                      <div className="flex justify-between"><span className="text-gray-500">Delivery</span><span className="font-medium text-green-600">Free</span></div>
                      <div className="flex justify-between"><span className="text-gray-500">Platform Fee</span><span className="font-medium text-green-600">₹0</span></div>
                    </div>
                    <div className="border-t border-gray-100 pt-3 mb-5 flex justify-between">
                      <span className="font-bold text-gray-700">Total</span>
                      <span className="font-bold text-xl text-forest-600">₹{cart.totalAmount?.toLocaleString('en-IN')}</span>
                    </div>
                    <Link to="/buyer/checkout" className="btn-primary w-full justify-center">
                      Proceed to Checkout
                    </Link>
                    <Link to="/marketplace" className="block text-center text-terra-500 text-sm mt-3 hover:underline">
                      ← Continue Shopping
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
