import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const farmerLinks = [
  { to: '/farmer/dashboard', label: 'Overview', icon: '📊' },
  { to: '/farmer/listings', label: 'My Listings', icon: '🌾' },
  { to: '/farmer/listings/add', label: 'Add Product', icon: '➕' },
  { to: '/farmer/orders', label: 'Orders', icon: '📦' },
  { to: '/farmer/analytics', label: 'Analytics', icon: '📈' },
  { to: '/chat', label: 'Messages', icon: '💬' },
];

const buyerLinks = [
  { to: '/buyer/dashboard', label: 'Overview', icon: '🏠' },
  { to: '/marketplace', label: 'Marketplace', icon: '🛒' },
  { to: '/buyer/cart', label: 'My Cart', icon: '🛍️' },
  { to: '/buyer/orders', label: 'My Orders', icon: '📦' },
  { to: '/chat', label: 'Messages', icon: '💬' },
];

const adminLinks = [
  { to: '/admin', label: 'Dashboard', icon: '📊' },
  { to: '/admin/users', label: 'Users', icon: '👥' },
  { to: '/admin/products', label: 'Products', icon: '🌾' },
  { to: '/admin/orders', label: 'Orders', icon: '📦' },
];

export default function DashboardSidebar() {
  const { user, logout } = useAuth();
  const links = user?.role === 'farmer' ? farmerLinks : user?.role === 'admin' ? adminLinks : buyerLinks;

  return (
    <aside className="w-64 flex-shrink-0 bg-white rounded-2xl shadow-card p-4 self-start sticky top-20">
      {/* User info */}
      <div className="flex items-center gap-3 p-3 mb-4 bg-cream-100 rounded-xl">
        {user?.avatar ? (
          <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover" />
        ) : (
          <div className="w-10 h-10 bg-forest-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
        )}
        <div className="min-w-0">
          <p className="font-semibold text-forest-600 text-sm truncate">{user?.name}</p>
          <p className="text-gray-400 text-xs capitalize">{user?.role}</p>
        </div>
      </div>

      {/* Nav links */}
      <nav className="flex flex-col gap-1">
        {links.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to.endsWith('dashboard') || to === '/admin'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-forest-600 text-white'
                  : 'text-gray-600 hover:bg-cream-100 hover:text-forest-600'
              }`
            }
          >
            <span>{icon}</span>
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
        >
          <span>🚪</span> Sign Out
        </button>
      </div>
    </aside>
  );
}
