import { Link } from 'react-router-dom';
import { ShieldCheckIcon } from '@heroicons/react/24/solid';

const serviceCards = [
  {
    image: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?w=400&q=80',
    title: 'Fresh Produce',
    description: 'Seasonal vegetables, fruits & grains harvested daily',
    tag: 'From ₹25/kg',
    tagColor: 'bg-green-100 text-green-800',
    link: '/marketplace?category=vegetables',
  },
  {
    image: 'https://images.unsplash.com/photo-1620458684690-bd93a73f7ee7?w=400&q=80',
    title: 'Farm Equipment',
    description: 'Rent or buy tractors, irrigation systems & more',
    tag: 'Rental available',
    tagColor: 'bg-blue-100 text-blue-800',
    link: '/marketplace?type=equipment',
  },
  {
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=400&q=80',
    title: 'Verified Farmers',
    description: 'Every seller is identity-verified with trust badges',
    tag: '✓ Verified',
    tagColor: 'bg-terra-500/10 text-terra-600',
    link: '/farmers',
  },
];

export default function TrustSection() {
  return (
    <section className="py-24 bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-terra-500 font-semibold text-sm uppercase tracking-widest mb-3">Why AgroMart</p>
          <h2 className="section-title mb-4">Trusted Connections,<br className="hidden sm:block" /> Real Harvests</h2>
          <p className="text-gray-500 max-w-xl mx-auto text-lg">
            We bridge the gap between farms and families — no wholesalers, no compromise.
          </p>
        </div>

        {/* Split layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: farm image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-card-hover h-[480px]">
              <img
                src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80"
                alt="Farmer working in the field"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-600/50 to-transparent" />

              {/* Floating badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-3 shadow-card">
                <div className="w-12 h-12 bg-forest-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <ShieldCheckIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-forest-600 text-sm">Quality Guaranteed</p>
                  <p className="text-gray-500 text-xs">100% fresh from farm to your doorstep</p>
                </div>
              </div>
            </div>

            {/* Decorative dot grid */}
            <div className="absolute -top-4 -left-4 w-24 h-24 opacity-20"
              style={{ backgroundImage: 'radial-gradient(#1F3D2B 1.5px, transparent 1.5px)', backgroundSize: '10px 10px' }} />
          </div>

          {/* Right: service cards */}
          <div className="flex flex-col gap-5">
            {serviceCards.map((card) => (
              <Link to={card.link} key={card.title}
                className="card flex gap-4 p-4 group hover:-translate-y-0.5 transition-all duration-200">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-20 h-20 rounded-xl object-cover flex-shrink-0 group-hover:scale-105 transition-transform duration-200"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-serif font-semibold text-forest-600 text-lg">{card.title}</h3>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ${card.tagColor}`}>
                      {card.tag}
                    </span>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed">{card.description}</p>
                </div>
              </Link>
            ))}

            {/* Trust metrics */}
            <div className="grid grid-cols-3 gap-4 mt-2">
              {[
                { icon: '🌿', value: '100%', label: 'Organic options' },
                { icon: '⚡', value: '24hr', label: 'Fast delivery' },
                { icon: '🔒', value: 'Safe', label: 'Secure payments' },
              ].map(({ icon, value, label }) => (
                <div key={label} className="text-center bg-white rounded-2xl p-4 shadow-card">
                  <div className="text-2xl mb-1">{icon}</div>
                  <div className="font-bold text-forest-600 text-sm">{value}</div>
                  <div className="text-gray-400 text-xs">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
