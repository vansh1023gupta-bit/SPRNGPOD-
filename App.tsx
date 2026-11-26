import React, { Suspense, lazy, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import SmartGatewaysSection from './components/SmartGatewaysSection';
import RolesSection from './components/RolesSection';
import EcosystemSection from './components/EcosystemSection';
import SolutionsSection from './components/SolutionsSection';
import WhySPRNGPODSection from './components/WhySPRNGPODSection';
import CTASection from './components/CTASection';
import CredibilityHighlights from './components/CredibilityHighlights';
import Testimonials from './components/Testimonials';
import SEO from './components/SEO';
const QuotationModal = lazy(() => import('./components/QuotationModal'));

// Direct import for immediate landing page rendering (0ms delay)
const HomePage = () => {
  const [isQuotationOpen, setIsQuotationOpen] = useState(false);

  return (
    <>
      <SEO
        title="SPRNGPOD – One Solution. Multiple Revenue Streams. Peace of Mind Built In."
        description="Connect people, properties, and technology through one intelligent building platform. Smart access, visitor management, AI concierge Valerie, and building automation for multifamily, commercial, student, and senior living."
        canonical="/"
        schema={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "Sprngpod",
          "url": "https://www.sprngpod.ca",
          "potentialAction": {
            "@type": "SearchAction",
            "target": "https://www.sprngpod.ca/resources/blogs?q={search_term_string}",
            "query-input": "required name=search_term_string"
          }
        }}
      />
      <Hero onGetQuotation={() => setIsQuotationOpen(true)} />
      <SmartGatewaysSection />
      <RolesSection />
      <CredibilityHighlights />
      <Testimonials />
      <WhySPRNGPODSection />
      {/* <EcosystemSection /> */}
      <SolutionsSection />
      <CTASection onGetQuotation={() => setIsQuotationOpen(true)} />

      {isQuotationOpen && (
        <Suspense fallback={null}>
          <QuotationModal isOpen={isQuotationOpen} onClose={() => setIsQuotationOpen(false)} />
        </Suspense>
      )}
    </>
  );
};

// Lazy load subpages to keep landing page bundle minimal and lightning fast
const HumanizedAI = lazy(() => import('./components/HumanizedAI'));
const MagicScroll = lazy(() => import('./components/MagicScroll'));
const RealUse = lazy(() => import('./components/RealUse'));
const FAQ = lazy(() => import('./components/FAQ'));
const VisitorPackages = lazy(() => import('./components/solutions/VisitorPackages'));
const SmartInfrastructure = lazy(() => import('./components/solutions/SmartInfrastructure'));
const SprngVAP = lazy(() => import('./components/solutions/SprngVAP'));
const VisitorManagementSolution = lazy(() => import('./components/solutions/VisitorManagementSolution'));
const WhySPRNGPOD = lazy(() => import('./components/WhySprngpod'));
const AboutUs = lazy(() => import('./components/AboutUs'));
const Contact = lazy(() => import('./components/Contact'));
const DealerPage = lazy(() => import('./components/DealerPage'));
const BlogPage = lazy(() => import('./components/BlogPage'));
const BlogDetailPage = lazy(() => import('./components/BlogDetailPage'));

const ValeriePage = () => (
  <>
    <SEO
      title="Meet Valerie - AI Building Concierge | Sprngpod"
      description="Experience Valerie, the intelligent AI building concierge by Sprngpod. 24/7 conversational support, smart living, and community interaction."
      canonical="/valerie"
    />
    <Suspense fallback={<div className="min-h-screen bg-[#0a0a0a]" />}>
      <HumanizedAI />
      <MagicScroll />
      <RealUse />
      <FAQ />
    </Suspense>
  </>
);

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const PageWrapper: React.FC<{
  title: string;
  description: string;
  canonical: string;
  children: React.ReactNode;
}> = ({ title, description, canonical, children }) => (
  <>
    <SEO title={title} description={description} canonical={canonical} />
    <Suspense fallback={<div className="min-h-screen w-full bg-[#0a0a0a]" />}>
      {children}
    </Suspense>
  </>
);

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <main className="min-h-screen w-full relative bg-[#0a0a0a] flex flex-col items-center">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/valerie" element={<ValeriePage />} />
          <Route
            path="/solutions/visitor-packages"
            element={
              <PageWrapper
                title="Visitor & Package Management | Sprngpod"
                description="Touchless visitor entry and automated parcel tracking for modern multifamily residential and commercial buildings."
                canonical="/solutions/visitor-packages"
              >
                <VisitorPackages />
              </PageWrapper>
            }
          />
          <Route
            path="/solutions/smart-infrastructure"
            element={
              <PageWrapper
                title="Smart Building Infrastructure & BMS/BAS | Sprngpod"
                description="Command common area lighting, HVAC, and energy from a single pane with Sprngpod connected building infrastructure."
                canonical="/solutions/smart-infrastructure"
              >
                <SmartInfrastructure />
              </PageWrapper>
            }
          />
          <Route
            path="/solutions/sprng-vap"
            element={
              <PageWrapper
                title="SPRNG VAP - Virtual Access Point | Sprngpod"
                description="Next-generation virtual access point delivering seamless, keyless mobile entry for residents and visitors."
                canonical="/solutions/sprng-vap"
              >
                <SprngVAP />
              </PageWrapper>
            }
          />
          <Route
            path="/solutions/visitor-management"
            element={
              <PageWrapper
                title="Visitor Management Solutions | Sprngpod"
                description="Modernize guest check-in, contractor badging, and lobby security with automated visitor management."
                canonical="/solutions/visitor-management"
              >
                <VisitorManagementSolution />
              </PageWrapper>
            }
          />
          <Route
            path="/why-sprngpod"
            element={
              <PageWrapper
                title="Why Choose Sprngpod - Smart Living For All | Sprngpod"
                description="Discover how Sprngpod bridges enterprise hardware reliability with humanized AI concierge technology."
                canonical="/why-sprngpod"
              >
                <WhySPRNGPOD />
              </PageWrapper>
            }
          />
          <Route
            path="/about-us"
            element={
              <PageWrapper
                title="About Sprngpod - Enterprise Engineering & Leadership | Sprngpod"
                description="Founded by former Cisco leaders with decades of networking and IoT hardware experience shipping at global scale."
                canonical="/about-us"
              >
                <AboutUs />
              </PageWrapper>
            }
          />
          <Route
            path="/contact-us"
            element={
              <PageWrapper
                title="Contact Sprngpod | Request a Demo"
                description="Get in touch with the Sprngpod team for building demos, partnerships, or product inquiries."
                canonical="/contact-us"
              >
                <Contact />
              </PageWrapper>
            }
          />
          <Route
            path="/partners/dealer"
            element={
              <PageWrapper
                title="Partner & Dealer Program | Sprngpod"
                description="Become a certified Sprngpod integrator or dealer to deliver smart building technology across North America."
                canonical="/partners/dealer"
              >
                <DealerPage />
              </PageWrapper>
            }
          />
          <Route
            path="/resources/blogs"
            element={
              <PageWrapper
                title="Sprngpod Insights & Blog | Smart Community Tech"
                description="Insights that power smarter communities. Practical guides and perspectives on building security, IoT, and concierge tech."
                canonical="/resources/blogs"
              >
                <BlogPage />
              </PageWrapper>
            }
          />
          <Route
            path="/resources/blogs/:slug"
            element={
              <PageWrapper
                title="Blog Article | Sprngpod"
                description="Read the latest articles and case studies on intelligent building management and smart living."
                canonical="/resources/blogs"
              >
                <BlogDetailPage />
              </PageWrapper>
            }
          />
        </Routes>
        <Footer />
      </main>
    </Router>
  );
};

export default App;
