import { CompanyOverviewBanner } from '@/components/home/CompanyOverviewBanner';
import { HeroSection } from '@/components/home/HeroSection';
import { MetricsBar } from '@/components/home/MetricsBar';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';
import { InfrastructureSection } from '@/components/home/InfrastructureSection';
import { CertificationsSection } from '@/components/home/CertificationsSection';
import { ProcessSection } from '@/components/home/ProcessSection';
import { QuickRfqSection } from '@/components/home/QuickRfqSection';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <CompanyOverviewBanner />
      <HeroSection />
      <MetricsBar />
      <FeaturedProducts />
      <InfrastructureSection />
      <CertificationsSection />
      <ProcessSection />
      <QuickRfqSection />
    </div>
  );
}
