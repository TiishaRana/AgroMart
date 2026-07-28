import { Link } from 'react-router-dom';
import { useState } from 'react';

const quickLinks = ['Home', 'About', 'Marketplace', 'Farmers', 'Blog'];
const supportLinks = ['FAQ', 'Shipping Policy', 'Returns', 'Privacy Policy', 'Terms of Service'];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(''); }
  };

  return (
    <footer className="bg-forest-600 text-cream-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">

          {/* Logo + tagline */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-terra-500 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 008 20C19 20 22 3 22 3c-1 2-8 4-8 4s-3 4-3 8c0 0-1-6 6-7z"/>
                </svg>
              </div>
              <span className="text-white font-serif font-bold text-xl">AgroMart</span>
            </Link>
            <p className="text-cream-300 text-sm leading-relaxed mb-6 max-w-xs">
              Connecting farmers directly with consumers for fresher produce, better prices, and a stronger agricultural community.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3">
              {[
                { label: 'Facebook', icon: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z' },
                { label: 'Twitter', icon: 'M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z' },
                { label: 'Instagram', icon: 'M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zM17.5 6.5h.01M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5z' },
              ].map(({ label, icon }) => (
                <a key={label} href="#" aria-label={label}
                  className="w-9 h-9 bg-white/10 hover:bg-terra-500 rounded-full flex items-center justify-center transition-colors">
                  <svg className="w-4 h-4 text-white" fill={label === 'Facebook' || label === 'Twitter' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((l) => (
                <li key={l}>
                  <Link to={`/${l.toLowerCase()}`} className="text-cream-300 hover:text-terra-400 text-sm transition-colors">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Support</h4>
            <ul className="space-y-2">
              {supportLinks.map((l) => (
                <li key={l}>
                  <a href="#" className="text-cream-300 hover:text-terra-400 text-sm transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-2 text-sm text-cream-300">
                <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-terra-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                123 Farm Road, Amritsar, Punjab 143001
              </li>
              <li className="flex items-center gap-2 text-sm text-cream-300">
                <svg className="w-4 h-4 flex-shrink-0 text-terra-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                hello@agromart.com
              </li>
              <li className="flex items-center gap-2 text-sm text-cream-300">
                <svg className="w-4 h-4 flex-shrink-0 text-terra-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                +91 98765 43210
              </li>
            </ul>

            {/* Newsletter */}
            <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Newsletter</h4>
            {subscribed ? (
              <p className="text-terra-400 text-sm font-medium">Thanks for subscribing! 🌱</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  required
                  className="flex-1 min-w-0 bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm text-white placeholder-cream-300 focus:outline-none focus:border-terra-400"
                />
                <button type="submit" className="bg-terra-500 hover:bg-terra-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors flex-shrink-0">
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-cream-300 text-sm">
            © {new Date().getFullYear()} AgroMart. All rights reserved.
          </p>
          <p className="text-cream-300 text-sm">
            Made with 🌱 for India's farmers
          </p>
        </div>
      </div>
    </footer>
  );
}
