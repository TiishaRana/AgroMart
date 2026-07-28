import HeroSection from '../components/home/HeroSection';
import TrustSection from '../components/home/TrustSection';
import HowItWorksSection from '../components/home/HowItWorksSection';
import FeaturedListings from '../components/home/FeaturedListings';
import TestimonialsSection from '../components/home/TestimonialsSection';

export default function Home() {
  return (
    <div className="pt-16">
      <HeroSection />
      <TrustSection />
      <HowItWorksSection />
      <FeaturedListings />
      <TestimonialsSection />
    </div>
  );
}
