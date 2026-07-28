import { useState } from 'react';
import toast from 'react-hot-toast';

const testimonials = [
  {
    name: 'Anita Singh',
    role: 'Regular Buyer, Delhi',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    quote: 'AgroMart completely changed how I shop for vegetables. The produce is so much fresher than the supermarket and the prices are unbeatable. I love that I know exactly which farm my food comes from.',
    rating: 5,
  },
  {
    name: 'Rajesh Kumar',
    role: 'Farmer, Amritsar Punjab',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    quote: 'Before AgroMart, I was selling to middlemen at half the price. Now I connect directly with buyers in cities and earn 40% more per quintal. This platform has genuinely changed my family\'s life.',
    rating: 5,
  },
  {
    name: 'Vikram Patel',
    role: 'Restaurant Owner, Mumbai',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
    quote: 'For my restaurant, freshness is everything. AgroMart lets me source directly from farms in nearby states. The real-time chat feature means I can negotiate bulk orders seamlessly. Highly recommended.',
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [form, setForm] = useState({ name: '', contact: '', message: '' });
  const [sending, setSending] = useState(false);
  const [activeQuote, setActiveQuote] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 800));
    toast.success('Message sent! We\'ll get back to you within 24 hours.');
    setForm({ name: '', contact: '', message: '' });
    setSending(false);
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-terra-500 font-semibold text-sm uppercase tracking-widest mb-3">Community</p>
          <h2 className="section-title">What Our Community Says</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Left: Contact Form */}
          <div className="bg-cream-100 rounded-3xl p-8">
            <h3 className="font-serif text-2xl font-bold text-forest-600 mb-2">Get in Touch</h3>
            <p className="text-gray-500 text-sm mb-6">Have a question? We respond within 24 hours.</p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Your Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Anita Singh"
                  required
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email or Phone</label>
                <input
                  type="text"
                  value={form.contact}
                  onChange={(e) => setForm({ ...form, contact: e.target.value })}
                  placeholder="anita@example.com or +91 98765 43210"
                  required
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Message</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="I'd like to know more about selling my produce..."
                  rows={4}
                  required
                  className="input-field resize-none"
                />
              </div>
              <button type="submit" disabled={sending} className="btn-primary justify-center">
                {sending ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : 'Send Message'}
              </button>
            </form>
          </div>

          {/* Right: Featured testimonial */}
          <div className="flex flex-col gap-6">
            <div className="relative bg-forest-600 rounded-3xl p-8 text-white flex-1">
              {/* Quote mark */}
              <div className="text-6xl text-terra-400 font-serif leading-none mb-4 opacity-60">"</div>

              <p className="text-cream-200 text-lg leading-relaxed mb-6 italic">
                {testimonials[activeQuote].quote}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={testimonials[activeQuote].image}
                    alt={testimonials[activeQuote].name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-terra-400"
                  />
                  <div>
                    <p className="font-semibold text-white">{testimonials[activeQuote].name}</p>
                    <p className="text-cream-300 text-xs">{testimonials[activeQuote].role}</p>
                  </div>
                </div>
                {/* Expand icon + dots */}
                <div className="flex flex-col items-end gap-2">
                  <div className="flex gap-1">
                    {'★★★★★'.split('').map((s, i) => (
                      <span key={i} className="text-terra-400 text-sm">{s}</span>
                    ))}
                  </div>
                  <div className="flex gap-1">
                    {testimonials.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveQuote(i)}
                        className={`w-2 h-2 rounded-full transition-colors ${i === activeQuote ? 'bg-terra-400' : 'bg-white/30 hover:bg-white/60'}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial cards row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="card p-6">
              <div className="flex items-center gap-3 mb-4">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="font-semibold text-forest-600 text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.role}</p>
                </div>
              </div>
              <div className="flex gap-0.5 mb-3">
                {[...Array(t.rating)].map((_, j) => (
                  <span key={j} className="text-terra-500 text-sm">★</span>
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed line-clamp-4">"{t.quote}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
