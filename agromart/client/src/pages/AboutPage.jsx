import { Link } from 'react-router-dom';

const team = [
  { name: 'Arjun Verma', role: 'Co-Founder & CEO', bio: 'Former agri-startup founder with 10 years in rural fintech.', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80' },
  { name: 'Meera Iyer', role: 'CTO', bio: 'Full-stack engineer passionate about technology for social good.', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80' },
  { name: 'Suresh Patil', role: 'Head of Farmer Relations', bio: 'Farmer by birth, tech entrepreneur by choice.', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80' },
];

const values = [
  { icon: '🌱', title: 'Farmer First', desc: 'Every decision we make starts with: is this good for farmers?' },
  { icon: '🤝', title: 'Direct Trade', desc: 'No middlemen. More money in the farmer\'s pocket, fresher food on your plate.' },
  { icon: '🔒', title: 'Trust & Safety', desc: 'Verified profiles, secure payments, and transparent reviews.' },
  { icon: '🌍', title: 'Sustainability', desc: 'Promoting organic farming and reducing food-miles across India.' },
];

export default function AboutPage() {
  return (
    <div className="pt-16 min-h-screen bg-cream-100">
      {/* Hero */}
      <div className="relative bg-forest-600 text-white py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1200&q=60)' }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-5xl font-bold mb-4">About AgroMart</h1>
          <p className="text-cream-300 text-xl max-w-2xl mx-auto leading-relaxed">
            We're on a mission to rebuild the connection between the people who grow our food and the people who eat it.
          </p>
        </div>
      </div>

      {/* Story */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-terra-500 font-semibold text-sm uppercase tracking-widest mb-3">Our Story</p>
            <h2 className="section-title mb-4">Born in a Wheat Field in Punjab</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              AgroMart was born in 2024 after co-founder Arjun watched his father — a third-generation wheat farmer — earn just ₹8 per kg for produce that sold in Delhi markets for ₹45. The math was broken. The system was broken.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              We built AgroMart to fix that math. By cutting out every unnecessary middleman and connecting farmers directly to buyers, we ensure more of every rupee stays where it belongs: with the people who grew the food.
            </p>
            <Link to="/register" className="btn-primary">Join the Movement</Link>
          </div>
          <div className="relative">
            <img src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&q=80" alt="Farmer in field" className="rounded-3xl shadow-card-hover w-full h-80 object-cover" />
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-card p-4 flex items-center gap-3">
              <div className="text-3xl">🌾</div>
              <div>
                <p className="font-bold text-forest-600 text-lg font-serif">2024</p>
                <p className="text-gray-400 text-xs">Founded in Amritsar, Punjab</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title">What We Stand For</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="card p-6 text-center">
                <div className="text-4xl mb-3">{v.icon}</div>
                <h3 className="font-serif font-bold text-forest-600 mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-terra-500 font-semibold text-sm uppercase tracking-widest mb-3">The People</p>
            <h2 className="section-title">Meet the Team</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-8">
            {team.map((m) => (
              <div key={m.name} className="card p-6 text-center">
                <img src={m.img} alt={m.name} className="w-20 h-20 rounded-full object-cover mx-auto mb-4 border-2 border-terra-400" />
                <h3 className="font-serif font-bold text-forest-600">{m.name}</h3>
                <p className="text-terra-500 text-xs font-semibold mb-2">{m.role}</p>
                <p className="text-gray-500 text-sm">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-forest-600 text-white text-center">
        <h2 className="font-serif text-3xl font-bold mb-4">Ready to grow with us?</h2>
        <p className="text-cream-300 mb-8 max-w-md mx-auto">Whether you grow crops or love fresh produce, there's a place for you in the AgroMart community.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register?role=farmer" className="btn-primary">I'm a Farmer</Link>
          <Link to="/marketplace" className="btn-outline">Browse Marketplace</Link>
        </div>
      </section>
    </div>
  );
}
