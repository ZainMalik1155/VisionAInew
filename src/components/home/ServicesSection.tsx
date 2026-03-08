import { motion } from "framer-motion";
import { Globe, Smartphone, Search, Megaphone, Bot } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

import webDevImg from "@/assets/services/web-development-real.jpg";
import appDevImg from "@/assets/services/app-development-real.jpg";
import aiSeoImg from "@/assets/services/seo-real.jpg";
import digitalMktImg from "@/assets/services/marketing-real.jpg";
import automationImg from "@/assets/services/automation-real.jpg";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description: "Custom modern websites, SaaS platforms, enterprise solutions built with cutting-edge technology.",
    tags: ["React", "Next.js", "Node.js", "TypeScript"],
    image: webDevImg,
  },
  {
    icon: Smartphone,
    title: "App Development",
    description: "Native and cross-platform iOS, Android, and progressive web applications.",
    tags: ["React Native", "Flutter", "Swift", "Kotlin"],
    image: appDevImg,
  },
  {
    icon: Search,
    title: "AI Powered SEO",
    description: "AI-driven search optimization that puts your business at the top of search results.",
    tags: ["Machine Learning", "NLP", "Analytics", "Schema"],
    image: aiSeoImg,
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description: "Meta ads, TikTok ads, Google ads and performance marketing that drives real results.",
    tags: ["Meta Ads", "TikTok", "Google Ads", "Analytics"],
    image: digitalMktImg,
  },
  {
    icon: Bot,
    title: "Automation & AI Tools",
    description: "AI chatbots, CRM automation, workflow automation that saves thousands of hours.",
    tags: ["GPT", "LangChain", "Zapier", "Custom AI"],
    image: automationImg,
  },
];

const ServicesSection = () => {
  return (
    <section className="py-24 relative" id="services">
      <div className="absolute inset-0 bg-gradient-radial" />
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading
          label="What We Do"
          title="Services That Scale"
          description="We combine cutting-edge AI with proven development practices to build systems that grow with your business."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group glass rounded-2xl overflow-hidden cursor-default hover-glow transition-all duration-500"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                <div className="absolute bottom-4 left-4 w-12 h-12 rounded-xl bg-gradient-to-br from-primary/30 to-secondary/30 backdrop-blur-sm flex items-center justify-center border border-primary/20">
                  <service.icon size={22} className="text-primary" />
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{service.description}</p>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map(tag => (
                    <span key={tag} className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
