import Layout from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Globe, Smartphone, Search, Megaphone, Bot, CheckCircle } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

import webDevImg from "@/assets/services/web-development-real.jpg";
import appDevImg from "@/assets/services/app-development-real.jpg";
import aiSeoImg from "@/assets/services/seo-real.jpg";
import digitalMktImg from "@/assets/services/marketing-real.jpg";
import automationImg from "@/assets/services/automation-real.jpg";

const servicesData = [
  {
    icon: Globe,
    title: "Web Development",
    description: "We build lightning-fast, conversion-optimized websites and SaaS platforms that scale with your business.",
    features: ["Custom React/Next.js development", "SaaS platform architecture", "Enterprise web applications", "E-commerce solutions", "Performance optimization", "API development & integration"],
    image: webDevImg,
  },
  {
    icon: Smartphone,
    title: "App Development",
    description: "Native and cross-platform mobile applications that deliver exceptional user experiences.",
    features: ["iOS & Android native apps", "Cross-platform with React Native", "Progressive web apps", "UI/UX design", "App Store optimization", "Backend infrastructure"],
    image: appDevImg,
  },
  {
    icon: Search,
    title: "AI Powered SEO",
    description: "Dominate search results with our AI-driven SEO strategies that adapt and improve automatically.",
    features: ["AI keyword research", "Content optimization", "Technical SEO audits", "Link building strategies", "Local SEO optimization", "Performance tracking"],
    image: aiSeoImg,
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description: "Data-driven marketing campaigns that deliver measurable ROI across all channels.",
    features: ["Meta & Instagram ads", "TikTok advertising", "Google Ads management", "Marketing automation", "Conversion optimization", "Analytics & reporting"],
    image: digitalMktImg,
  },
  {
    icon: Bot,
    title: "Automation & AI Tools",
    description: "Intelligent automation solutions that eliminate manual work and boost productivity.",
    features: ["AI chatbot development", "CRM automation", "Workflow automation", "Custom AI models", "Data processing pipelines", "Integration services"],
    image: automationImg,
  },
];

const ServicesPage = () => {
  return (
    <Layout>
      <section className="pt-32 pb-24">
        <div className="container mx-auto px-6">
          <SectionHeading
            label="Our Services"
            title="End-to-End Digital Solutions"
            description="From concept to deployment, we handle every aspect of your digital transformation."
          />

          <div className="space-y-24">
            {servicesData.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7 }}
                className={`grid lg:grid-cols-2 gap-12 items-center`}
              >
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-6">
                    <service.icon size={28} className="text-primary" />
                  </div>
                  <h3 className="font-display text-3xl font-bold text-foreground mb-4">{service.title}</h3>
                  <p className="text-muted-foreground text-lg mb-8 leading-relaxed">{service.description}</p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {service.features.map(f => (
                      <div key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle size={16} className="text-primary shrink-0" />
                        {f}
                      </div>
                    ))}
                  </div>
                </div>
                <div className={`glass rounded-2xl overflow-hidden h-80 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ServicesPage;
