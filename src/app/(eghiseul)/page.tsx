import { HeroSection } from '@/components/home/hero-section';
import { FeaturedServices } from '@/components/home/featured-services';
import { WhyUsSection } from '@/components/home/why-us-section';
import { UseCasesSection } from '@/components/home/use-cases-section';
import { HowItWorksSection } from '@/components/home/how-it-works-section';
import { TestimonialsSection } from '@/components/home/testimonials-section';
import { FAQSection } from '@/components/home/faq-section';
import { buildHomepageFaqItems, toFaqSchemaPairs } from '@/components/home/faq-data';
import { ServiceLinksSection } from '@/components/home/service-links-section';
import { ArticlesSection } from '@/components/home/articles-section';
import { FinalCTASection } from '@/components/home/final-cta-section';
import { Footer } from '@/components/home/footer';
import { buildHomepageGraph } from '@/lib/seo/homepage-schema';
import { getPublicServiceFacts } from '@/lib/services/public-facts';
import type { Metadata } from 'next';

// The root layout's default description still lists caziere and stare civilă
// (src/app/layout.tsx, shared). The homepage overrides description, OG and
// Twitter with the services eGhișeul.ro still obtains; title and canonical
// stay the layout's.
const HOME_TITLE = 'eGhișeul.ro — Servicii de obținere a documentelor, fără ghișeu';
const HOME_DESCRIPTION =
  'Obținem extras de carte funciară, extras de plan cadastral și alte acte cadastrale, plus certificatul constatator ONRC, fără să mergi la ghișeu.';

export const metadata: Metadata = {
  description: HOME_DESCRIPTION,
  openGraph: {
    type: 'website',
    locale: 'ro_RO',
    url: 'https://eghiseul.ro/',
    siteName: 'eGhiseul.ro',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [{ url: '/og/default.png', width: 1200, height: 630, alt: 'eGhiseul.ro — documente online' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ['/og/default.png'],
  },
};

// Prețul și termenul vin din tabela `services` (aceeași sursă ca paginile de
// serviciu); o schimbare din admin ajunge aici în cel mult o oră. Pagina rămâne
// statică (ISR) — nu citi `headers()`/cookies aici.
export const revalidate = 3600;

const HOMEPAGE_SERVICE_SLUGS = [
  'extras-carte-funciara',
  'extras-plan-cadastral',
  'identificare-imobil',
  'certificat-constatator',
];

export default async function HomePage() {
  const facts = await getPublicServiceFacts(HOMEPAGE_SERVICE_SLUGS);
  const faqItems = buildHomepageFaqItems(facts);
  return (
    <main id="main-content" className="min-h-screen">
      {/* Site-wide JSON-LD: Organization + WebSite + WebPage + ItemList + FAQPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildHomepageGraph(toFaqSchemaPairs(faqItems))) }}
      />

      {/* 1. Hero Section */}
      <HeroSection />

      {/* 1b. Linkuri cu ancoră exactă spre fiecare pagină de serviciu (hub de brand) */}
      <ServiceLinksSection facts={facts} />

      {/* 2. Cum funcționează în 3 pași (sub hero) — include bara de trust */}
      <HowItWorksSection />

      {/* 3. Featured Services */}
      <section id="servicii">
        <FeaturedServices facts={facts} />
      </section>

      {/* 4. De ce eGhișeul — trust & diferențiere */}
      <WhyUsSection />

      {/* 5. Recenzii Google — social proof */}
      <TestimonialsSection />

      {/* 6. Use Cases - When you need us */}
      <UseCasesSection />

      {/* 7. Final CTA — deasupra FAQ */}
      <FinalCTASection />

      {/* 8. FAQ */}
      <FAQSection items={faqItems} />

      {/* 9. Ghiduri & articole recente (parity cu site-ul WP + internal linking) */}
      <ArticlesSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
