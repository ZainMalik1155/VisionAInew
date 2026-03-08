import Layout from "@/components/layout/Layout";
import PricingSection from "@/components/home/PricingSection";
import FAQSection from "@/components/home/FAQSection";
import ContactSection from "@/components/home/ContactSection";

const PricingPage = () => {
  return (
    <Layout>
      <div className="pt-20">
        <PricingSection />
        <FAQSection />
        <ContactSection />
      </div>
    </Layout>
  );
};

export default PricingPage;
