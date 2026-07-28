import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import {
  Bars3Icon, XMarkIcon, ShoppingCartIcon,
  UserCircleIcon, ChevronDownIcon
} from '@heroicons/react/24/outline';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Marketplace', to: '/marketplace' },
  { label: 'Farmers', to: '/farmers' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
    setDropdownOpen(false);
  };

  const dashboardLink = user?.role === 'farmer'
    ? '/farmer/dashboard'
    : user?.role === 'admin'
    ? '/admin'
    : '/buyer/dashboard';

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-forest-600 shadow-lg' : 'bg-forest-600'}`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
            <div className="w-8 h-8 bg-terra-500 rounded-full flex items-center justify-center group-hover:bg-terra-400 transition-colors">
              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 008 20C19 20 22 3 22 3c-1 2-8 4-8 4s-3 4-3 8c0 0-1-6 6-7z"/>
              </svg>
            </div>
            <span className="text-white font-serif font-bold text-xl tracking-tight">AgroMart</span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-terra-400 bg-white/10'
                      : 'text-cream-200 hover:text-white hover:bg-white/10'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            {/* Cart (buyers only) */}
            {user?.role === 'buyer' && (
              <Link to="/buyer/cart" className="relative p-2 text-cream-200 hover:text-white transition-colors">
                <ShoppingCartIcon className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-terra-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    {cartCount > 9 ? '9+' : cartCount}
                  </span>
                )}
              </Link>
            )}

            {/* Auth */}
            {user ? (
              <div className="relative hidden lg:block">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 text-cream-200 hover:text-white transition-colors px-3 py-2 rounded-lg hover:bg-white/10"
                >
                  {user.avatar
                    ? <img src={user.avatar} alt={user.name} className="w-7 h-7 rounded-full object-cover" />
                    : <UserCircleIcon className="w-7 h-7" />
                  }
                  <span className="text-sm font-medium max-w-[120px] truncate">{user.name}</span>
                  <ChevronDownIcon className={`w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-card-hover border border-gray-100 py-2 fade-in">
                    <Link to={dashboardLink} onClick={() => setDropdownOpen(false)}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-cream-100 hover:text-forest-600 transition-colors">
                      Dashboard
                    </Link>
                    {user.role !== 'admin' && (
                      <Link to="/chat" onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-cream-100 hover:text-forest-600 transition-colors">
                        Messages
                      </Link>
                    )}
                    <hr className="my-1 border-gray-100" />
                    <button onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/register" className="hidden lg:inline-flex btn-primary text-sm py-2 px-5">
                Get Started
              </Link>
            )}

            {/* Mobile hamburger */}
            <button onClick={() => setOpen(!open)} className="lg:hidden p-2 text-cream-200 hover:text-white">
              {open ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="lg:hidden border-t border-white/10 py-4 fade-in">
            {navLinks.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-3 text-sm font-medium rounded-lg mb-1 transition-colors ${
                    isActive ? 'text-terra-400 bg-white/10' : 'text-cream-200 hover:text-white hover:bg-white/10'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
            <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-2">
              {user ? (
                <>
                  <Link to={dashboardLink} onClick={() => setOpen(false)}
                    className="block px-4 py-2 text-sm text-cream-200 hover:text-white">Dashboard</Link>
                  <Link to="/chat" onClick={() => setOpen(false)}
                    className="block px-4 py-2 text-sm text-cream-200 hover:text-white">Messages</Link>
                  <button onClick={handleLogout}
                    className="text-left px-4 py-2 text-sm text-red-300 hover:text-red-200">Sign Out</button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setOpen(false)} className="btn-outline text-sm py-2 px-5 justify-center">Sign In</Link>
                  <Link to="/register" onClick={() => setOpen(false)} className="btn-primary text-sm py-2 px-5 justify-center">Get Started</Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
