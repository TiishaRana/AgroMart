import { useState } from 'react';
import toast from 'react-hot-toast';

const faqs = [
  { q: 'How do I start selling on AgroMart?', a: 'Register as a Farmer, complete your profile, and start listing your crops or equipment. It takes less than 10 minutes.' },
  { q: 'Is there a commission on sales?', a: 'AgroMart charges zero commission on sales. We earn through optional premium features for farmers.' },
  { q: 'How are payments handled?', a: 'We support Cash on Delivery, UPI, and card payments via Razorpay. Payments are transferred directly to farmers.' },
  { q: 'How do I verify my farmer account?', a: 'Submit your Aadhaar/Kisan card via the dashboard. Our team verifies within 48 hours and adds a trust badge to your profile.' },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    toast.success('Message sent! We\'ll respond within 24 hours.');
    setForm({ name: '', email: '', subject: '', message: '' });
    setLoading(false);
  };

  return (
    <div className="pt-16 min-h-screen bg-cream-100">
      <div className="bg-forest-600 text-white py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-4xl font-bold mb-3">Get in Touch</h1>
          <p className="text-cream-300 text-lg">Questions, feedback, or partnership inquiries — we read every message.</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact form */}
          <div>
            <h2 className="font-serif text-2xl font-bold text-forest-600 mb-6">Send a Message</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Name *</label>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Anita Singh" required className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Email *</label>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" required className="input-field" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Subject</label>
                <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="How can we help?" className="input-field" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Message *</label>
                <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={5} required placeholder="Tell us what's on your mind..." className="input-field resize-none" />
              </div>
              <button type="submit" disabled={loading} className="btn-primary justify-center">
                {loading ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</> : 'Send Message'}
              </button>
            </form>
          </div>

          {/* Info + FAQ */}
          <div>
            <div className="card p-6 mb-6">
              <h3 className="font-serif font-bold text-forest-600 mb-4">Contact Info</h3>
              <div className="flex flex-col gap-4">
                {[
                  { icon: '📍', label: '123 Farm Road, Amritsar, Punjab 143001' },
                  { icon: '📧', label: 'hello@agromart.com' },
                  { icon: '📞', label: '+91 98765 43210' },
                  { icon: '🕐', label: 'Mon–Sat, 9 AM – 6 PM IST' },
                ].map(({ icon, label }) => (
                  <div key={label} className="flex items-start gap-3 text-sm text-gray-600">
                    <span className="text-lg flex-shrink-0">{icon}</span>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-serif font-bold text-forest-600 mb-4">Frequently Asked Questions</h3>
              <div className="flex flex-col gap-2">
                {faqs.map((faq, i) => (
                  <div key={i} className="card overflow-hidden">
                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between p-4 text-left">
                      <span className="font-medium text-gray-700 text-sm pr-4">{faq.q}</span>
                      <span className={`text-terra-500 flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`}>▾</span>
                    </button>
                    {openFaq === i && (
                      <div className="px-4 pb-4 text-gray-500 text-sm border-t border-gray-100 pt-3 fade-in">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
