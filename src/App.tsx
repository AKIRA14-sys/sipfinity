import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesAndMenu } from './components/ServicesAndMenu';
import { PackagesSection } from './components/PackagesSection';
import { BookingWizard } from './components/BookingWizard';
import { TestimonialsAndFooter } from './components/TestimonialsAndFooter';
import {
  DEFAULT_ADDONS,
  DEFAULT_MEDIA,
  DEFAULT_PACKAGES,
  DEFAULT_PRODUCTS,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_TESTIMONIALS,
} from './data/catalog';
import { fetchSiteBundle, SiteBundle } from './services/siteData';

const INITIAL_BUNDLE: SiteBundle = {
  settings: DEFAULT_SITE_SETTINGS,
  products: DEFAULT_PRODUCTS,
  packages: DEFAULT_PACKAGES,
  addons: DEFAULT_ADDONS,
  media: DEFAULT_MEDIA,
  testimonials: DEFAULT_TESTIMONIALS,
  source: 'default',
};

export default function App() {
  const [bundle, setBundle] = useState<SiteBundle>(INITIAL_BUNDLE);
  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    DEFAULT_PACKAGES[1].id
  );

  useEffect(() => {
    let active = true;
    fetchSiteBundle().then((data) => {
      if (!active) return;
      setBundle(data);
      if (data.packages.length > 0 && !data.packages.some((p) => p.id === selectedPackageId)) {
        setSelectedPackageId(data.packages[0].id);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#09090B] text-[#FAF8F5]">
      <Navbar settings={bundle.settings} />
      <main>
        <Hero settings={bundle.settings} />
        <ServicesAndMenu products={bundle.products} media={bundle.media} />
        <PackagesSection
          packages={bundle.packages}
          selectedPackageId={selectedPackageId}
          onSelectPackage={setSelectedPackageId}
        />
        <BookingWizard
          settings={bundle.settings}
          packages={bundle.packages}
          addons={bundle.addons}
          selectedPackageId={selectedPackageId}
          onSelectPackage={setSelectedPackageId}
        />
        <TestimonialsAndFooter
          settings={bundle.settings}
          testimonials={bundle.testimonials}
        />
      </main>
    </div>
  );
}
