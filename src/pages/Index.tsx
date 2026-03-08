import Layout from "@/components/layout/Layout";
import PrimaryHeroSection from "@/components/home/PrimaryHeroSection";
import HeroSection from "@/components/home/HeroSection";
import TrustSection from "@/components/home/TrustSection";
import ServicesSection from "@/components/home/ServicesSection";
import PortfolioSection from "@/components/home/PortfolioSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import StatsSection from "@/components/home/StatsSection";
import TeamSection from "@/components/home/TeamSection";
import PricingSection from "@/components/home/PricingSection";
import FAQSection from "@/components/home/FAQSection";
import BlogSection from "@/components/home/BlogSection";
import ContactSection from "@/components/home/ContactSection";

const Index = () => {
  return (
    <Layout>
      <PrimaryHeroSection />
      <HeroSection />
      <TrustSection />
      <ServicesSection />
      <PortfolioSection limit={6} />
      <StatsSection />
      <TeamSection />
      <TestimonialsSection limit={6} />
      <PricingSection />
      <FAQSection />
      <BlogSection limit={3} />
      <ContactSection />
    </Layout>
  );
};

export default Index;
