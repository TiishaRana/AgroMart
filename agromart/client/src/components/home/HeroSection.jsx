import { Link } from 'react-router-dom';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image with green tint overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1600&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-forest-600/90 via-forest-600/75 to-forest-800/80" />

      {/* Decorative organic shapes */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-terra-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-forest-400/10 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
          <span className="w-2 h-2 rounded-full bg-terra-400 animate-pulse" />
          <span className="text-cream-200 text-sm font-medium">Connecting 1,200+ Farmers Across India</span>
        </div>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-serif font-bold text-white leading-tight mb-6 max-w-5xl mx-auto">
          Grow Together —
          <span className="block text-terra-400">Farm Fresh,</span>
          Direct to You
        </h1>

        {/* Subheading */}
        <p className="text-cream-200 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Skip the middlemen. Buy directly from verified local farmers — fresher produce, better prices, real relationships.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link to="/marketplace" className="btn-primary text-base px-8 py-4 text-lg">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Start Trading
          </Link>
          <Link to="/marketplace" className="btn-outline text-base px-8 py-4 text-lg">
            Browse Marketplace
          </Link>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
          {[
            { value: '1,200+', label: 'Farmers' },
            { value: '8,500+', label: 'Products' },
            { value: '25,000+', label: 'Happy Buyers' },
          ].map(({ value, label }) => (
            <div key={label} className="bg-white/10 backdrop-blur-sm rounded-2xl px-4 py-4 border border-white/10">
              <div className="text-2xl font-bold text-terra-400 font-serif">{value}</div>
              <div className="text-cream-300 text-xs mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream-300/60">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-cream-300/60 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
