import { useState } from 'react';
import { Link } from 'react-router-dom';

const farmerSteps = [
  {
    num: '01',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
      </svg>
    ),
    title: 'List Your Crop',
    desc: 'Upload photos, set price, quantity and harvest date. It takes under 5 minutes.',
  },
  {
    num: '02',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Connect with Buyers',
    desc: 'Chat directly with interested buyers, negotiate prices, and confirm orders.',
  },
  {
    num: '03',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Get Paid Directly',
    desc: 'Receive payments instantly via UPI, Razorpay, or cash on delivery — zero commission.',
  },
];

const buyerSteps = [
  {
    num: '01',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    title: 'Browse & Filter',
    desc: 'Search crops by category, location, organic certification, and price range.',
  },
  {
    num: '02',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Place Your Order',
    desc: 'Add to cart, choose delivery address, and checkout securely in seconds.',
  },
  {
    num: '03',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    title: 'Get Fresh Delivery',
    desc: 'Farm-fresh produce delivered to your door, track your order every step.',
  },
];

const sideImages = [
  'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400&q=80',
  'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&q=80',
];

export default function HowItWorksSection() {
  const [tab, setTab] = useState('farmer');
  const steps = tab === 'farmer' ? farmerSteps : buyerSteps;

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-terra-500 font-semibold text-sm uppercase tracking-widest mb-3">Simple Process</p>
          <h2 className="section-title mb-4">How AgroMart Works</h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Whether you grow it or want it — getting started takes just 3 steps.
          </p>
        </div>

        {/* Tab Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-cream-100 rounded-full p-1.5 flex gap-1 shadow-inner">
            <button
              onClick={() => setTab('farmer')}
              className={`px-8 py-3 rounded-full text-sm font-semibold transition-all duration-200 ${
                tab === 'farmer'
                  ? 'bg-forest-600 text-white shadow-md'
                  : 'text-gray-500 hover:text-forest-600'
              }`}
            >
              🌾 For Farmers
            </button>
            <button
              onClick={() => setTab('buyer')}
              className={`px-8 py-3 rounded-full text-sm font-semibold transition-all duration-200 ${
                tab === 'buyer'
                  ? 'bg-terra-500 text-white shadow-md'
                  : 'text-gray-500 hover:text-terra-500'
              }`}
            >
              🛒 For Buyers
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: stacked photo cards */}
          <div className="relative hidden lg:block">
            <div className="relative h-[500px]">
              <div className="absolute top-0 left-0 w-72 h-80 rounded-3xl overflow-hidden shadow-card-hover rotate-2">
                <img src={sideImages[0]} alt="Farmer harvesting" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-0 right-0 w-64 h-72 rounded-3xl overflow-hidden shadow-card-hover -rotate-2">
                <img src={sideImages[1]} alt="Packing produce" className="w-full h-full object-cover" />
              </div>
              {/* Floating contact card */}
              <div className="absolute bottom-8 left-8 bg-white rounded-2xl shadow-card p-4 flex items-center gap-3 max-w-xs z-10">
                <div className="w-10 h-10 bg-terra-500/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-terra-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-forest-600 font-semibold text-sm">Local Farmers Near You</p>
                  <p className="text-gray-400 text-xs">Connect with farmers in your city</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: steps + CTA */}
          <div className="fade-in">
            <div className="flex flex-col gap-6 mb-8">
              {steps.map((step, i) => (
                <div key={i} className="flex gap-5 group">
                  <div className="flex flex-col items-center">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 text-white transition-colors
                      ${tab === 'farmer' ? 'bg-forest-600 group-hover:bg-forest-500' : 'bg-terra-500 group-hover:bg-terra-400'}`}>
                      {step.icon}
                    </div>
                    {i < steps.length - 1 && (
                      <div className="w-px flex-1 mt-2 bg-gray-200" />
                    )}
                  </div>
                  <div className="pb-6">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-gray-300">{step.num}</span>
                      <h3 className="font-serif font-semibold text-forest-600 text-lg">{step.title}</h3>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              to={tab === 'farmer' ? '/register?role=farmer' : '/marketplace'}
              className={`inline-flex items-center gap-2 font-semibold px-8 py-4 rounded-full text-white transition-all shadow-md hover:shadow-lg active:scale-95
                ${tab === 'farmer' ? 'bg-forest-600 hover:bg-forest-500' : 'bg-terra-500 hover:bg-terra-600'}`}
            >
              {tab === 'farmer' ? '🌾 Start Selling Today' : '🛒 Browse Products'}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
