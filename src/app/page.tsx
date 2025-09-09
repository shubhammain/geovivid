import { SiteHeader } from '@/components/site-header';
import { HeroSection } from '@/components/hero-section';
import { SectorsSection } from '@/components/sectors-section';
import { SolutionsToolSection } from '@/components/solutions-tool-section';
import { SiteFooter } from '@/components/site-footer';
import { ContactSection } from '@/components/contact-section';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <SectorsSection />
        <SolutionsToolSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
