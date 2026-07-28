import { Link } from 'react-router-dom';

const posts = [
  {
    slug: 'direct-farm-trade',
    title: 'Why Direct Farm-to-Consumer Trade is the Future',
    excerpt: 'Cutting out middlemen isn\'t just good for farmers — it creates a more resilient, transparent food system for everyone involved.',
    category: 'Agriculture',
    date: 'July 15, 2026',
    author: 'Arjun Verma',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&q=80',
  },
  {
    slug: 'organic-farming-guide',
    title: 'A Beginner\'s Guide to Organic Farming in India',
    excerpt: 'Transitioning to organic farming requires patience, but the premium prices and healthier soil make it worthwhile for most smallholders.',
    category: 'Farming Tips',
    date: 'July 8, 2026',
    author: 'Priya Sharma',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=600&q=80',
  },
  {
    slug: 'digital-payments-farmers',
    title: 'How Digital Payments Are Transforming Rural India',
    excerpt: 'UPI adoption in Tier-3 cities has given small farmers the ability to receive instant payments without trips to the bank.',
    category: 'Technology',
    date: 'June 30, 2026',
    author: 'Meera Iyer',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80',
  },
  {
    slug: 'mango-season-2026',
    title: 'Mango Season 2026: What Buyers Should Know',
    excerpt: 'This year\'s Alphonso harvest in Ratnagiri is expected to be exceptional. Here\'s how to buy directly from farmers and what to look for.',
    category: 'Seasonal',
    date: 'June 20, 2026',
    author: 'Suresh Patil',
    readTime: '3 min read',
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=600&q=80',
  },
  {
    slug: 'equipment-rental-guide',
    title: 'Farm Equipment Rental: Save Costs, Not Corners',
    excerpt: 'For small and medium farms, renting equipment through AgroMart can reduce capital expenditure by up to 60% annually.',
    category: 'Equipment',
    date: 'June 12, 2026',
    author: 'Arjun Verma',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1620458684690-bd93a73f7ee7?w=600&q=80',
  },
  {
    slug: 'buyer-freshness-tips',
    title: '5 Tips for Buying the Freshest Produce Online',
    excerpt: 'Check harvest dates, read farmer reviews, and filter by location — these simple habits ensure you always get the best quality.',
    category: 'Buyer Guide',
    date: 'June 5, 2026',
    author: 'Meera Iyer',
    readTime: '3 min read',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80',
  },
];

const CATEGORIES = ['All', 'Agriculture', 'Farming Tips', 'Technology', 'Seasonal', 'Equipment', 'Buyer Guide'];

export default function BlogPage() {
  return (
    <div className="pt-16 min-h-screen bg-cream-100">
      {/* Header */}
      <div className="bg-forest-600 text-white py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-4xl font-bold mb-3">AgroMart Blog</h1>
          <p className="text-cream-300 text-lg">Stories from the field — farming tips, market insights, and community news.</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category pills */}
        <div className="flex gap-2 flex-wrap mb-10">
          {CATEGORIES.map((cat) => (
            <button key={cat}
              className="px-4 py-2 rounded-full text-sm font-medium bg-white border border-gray-200 text-gray-600 hover:bg-forest-600 hover:text-white hover:border-forest-600 transition-colors">
              {cat}
            </button>
          ))}
        </div>

        {/* Featured post */}
        <div className="card overflow-hidden mb-10 group">
          <div className="grid md:grid-cols-2">
            <div className="h-64 md:h-auto overflow-hidden">
              <img src={posts[0].image} alt={posts[0].title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-8 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-3">
                <span className="bg-terra-500/10 text-terra-600 text-xs font-semibold px-3 py-1 rounded-full">{posts[0].category}</span>
                <span className="text-gray-400 text-xs">{posts[0].readTime}</span>
              </div>
              <h2 className="font-serif text-2xl font-bold text-forest-600 mb-3 group-hover:text-forest-500 transition-colors">
                {posts[0].title}
              </h2>
              <p className="text-gray-500 leading-relaxed mb-5">{posts[0].excerpt}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <div className="w-7 h-7 bg-forest-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {posts[0].author.charAt(0)}
                  </div>
                  <span>{posts[0].author}</span>
                  <span>·</span>
                  <span>{posts[0].date}</span>
                </div>
                <button className="text-terra-500 font-semibold text-sm hover:underline">Read →</button>
              </div>
            </div>
          </div>
        </div>

        {/* Grid of remaining posts */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.slice(1).map((post) => (
            <div key={post.slug} className="card overflow-hidden group hover:-translate-y-1 transition-all duration-200">
              <div className="h-44 overflow-hidden">
                <img src={post.image} alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-forest-600/10 text-forest-600 text-xs font-semibold px-2.5 py-0.5 rounded-full">{post.category}</span>
                  <span className="text-gray-400 text-xs">{post.readTime}</span>
                </div>
                <h3 className="font-serif font-bold text-forest-600 mb-2 leading-snug group-hover:text-forest-500 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-gray-400 border-t border-gray-100 pt-3">
                  <span>{post.author} · {post.date}</span>
                  <button className="text-terra-500 font-semibold hover:underline">Read →</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter CTA */}
        <div className="mt-16 bg-forest-600 rounded-3xl p-10 text-white text-center">
          <h3 className="font-serif text-2xl font-bold mb-2">Never miss a harvest update</h3>
          <p className="text-cream-300 mb-6">Get farming tips, market prices, and seasonal alerts directly in your inbox.</p>
          <div className="flex max-w-sm mx-auto gap-2">
            <input type="email" placeholder="your@email.com"
              className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-cream-300 focus:outline-none focus:border-terra-400 text-sm" />
            <button className="bg-terra-500 hover:bg-terra-600 text-white px-5 py-3 rounded-xl text-sm font-semibold transition-colors flex-shrink-0">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
