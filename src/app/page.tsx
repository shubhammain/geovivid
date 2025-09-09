import { SiteHeader } from '@/components/site-header';
import { HeroSection } from '@/components/hero-section';
import { SectorsSection } from '@/components/sectors-section';
import { SolutionsToolSection } from '@/components/solutions-tool-section';
import { SiteFooter } from '@/components/site-footer';
import { AboutSection } from '@/components/about-section';
import { ContactSection } from '@/components/contact-section';


export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <SectorsSection />
        <SolutionsToolSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
