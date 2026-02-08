
import { Header } from '@/components/layout/header';
import { Hero } from '@/components/sections/hero';
import { StoriesSection } from '@/components/sections/stories';
import { ActivitiesSection } from '@/components/sections/activities';
import { BooksSection } from '@/components/sections/books';
import { ResourcesSection } from '@/components/sections/resources';
import { CommunitySection } from '@/components/sections/community';
import { GallerySection } from '@/components/sections/gallery';
import { SupportSection } from '@/components/sections/support';
import { NewsletterSection } from '@/components/sections/newsletter';
import { Footer } from '@/components/layout/footer';
import { AccessibilityPanel } from '@/components/accessibility-panel';
import { LanguageProvider } from '@/components/language-context';

export default function Home() {
  return (
    <LanguageProvider>
      <div className="relative min-h-screen">
        <AccessibilityPanel />
        <Header />
        <main>
          <Hero />
          <StoriesSection />
          <ActivitiesSection />
          <BooksSection />
          <ResourcesSection />
          <CommunitySection />
          <GallerySection />
          <SupportSection />
          <NewsletterSection />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
