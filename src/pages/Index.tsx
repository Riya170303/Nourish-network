import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/home/HeroSection';
import { ImpactStats } from '@/components/home/ImpactStats';
import { HowItWorks } from '@/components/home/HowItWorks';
import { FeaturedDonations } from '@/components/home/FeaturedDonations';
import { UserTypeCards } from '@/components/home/UserTypeCards';
import { CTASection } from '@/components/home/CTASection';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ImpactStats />
        <HowItWorks />
        <FeaturedDonations />
        <UserTypeCards />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
