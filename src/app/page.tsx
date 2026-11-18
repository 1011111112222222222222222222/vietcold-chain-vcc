import { CompanyOverviewBanner } from '@/components/home/CompanyOverviewBanner';
import { FrozenProductsCarousel } from '@/components/home/FrozenProductsCarousel';
import { FreezeDriedProductsCarousel } from '@/components/home/FreezeDriedProductsCarousel';
import { CustomCategoryCarousels } from '@/components/home/CustomCategoryCarousels';
import { HomeAboutSection } from '@/components/home/HomeAboutSection';
import { CertificationsBar } from '@/components/home/CertificationsBar';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Hero Banner chính (Giữ nguyên banner toàn cảnh nhà máy VCC) */}
      <CompanyOverviewBanner />

      {/* 2. Section: Our Product - Frozen Product */}
      <FrozenProductsCarousel />

      {/* 3. Section: Freeze-Dried Product */}
      <FreezeDriedProductsCarousel />

      {/* 3.5. Dynamic Carousels for any new categories added by SuperAdmin */}
      <CustomCategoryCarousels />

      {/* 4. Section: About Us (2-column layout: Left Image, Right Text narrative) */}
      <HomeAboutSection />

      {/* 5. Section: Certifications Bar (FDA • HACCP • CTGCC • ISO) */}
      <CertificationsBar />
    </div>
  );
}
