import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";

import constructionImg from "@/assets/portfolio/construction-site.jpg";
import ecommerceImg from "@/assets/portfolio/ecommerce-store.jpg";
import aiChatbotImg from "@/assets/portfolio/ai-chatbot.jpg";
import saasImg from "@/assets/portfolio/saas-platform.jpg";
import healthcareImg from "@/assets/portfolio/healthcare-booking.jpg";
import realEstateImg from "@/assets/portfolio/real-estate.jpg";
import shopifyImg from "@/assets/portfolio/shopify-store.jpg";
import restaurantImg from "@/assets/portfolio/restaurant-ordering.jpg";
import fitnessImg from "@/assets/portfolio/fitness-app.jpg";
import legalImg from "@/assets/portfolio/legal-firm.jpg";

export const projects = [
  { title: "BuildPro Construction", category: "Web Development", image: constructionImg, tags: ["React", "Node.js", "Tailwind"], description: "Modern construction company website with project showcase and lead generation." },
  { title: "LuxeCart Fashion", category: "E-Commerce", image: ecommerceImg, tags: ["Shopify", "Custom Theme", "Analytics"], description: "Premium fashion e-commerce brand with custom shopping experience." },
  { title: "NexusBot AI Dashboard", category: "AI/SaaS", image: aiChatbotImg, tags: ["GPT-4", "React", "Python"], description: "AI chatbot dashboard with real-time analytics and conversation management." },
  { title: "DataFlow Analytics", category: "SaaS Platform", image: saasImg, tags: ["TypeScript", "PostgreSQL", "AWS"], description: "Enterprise SaaS analytics platform with real-time data visualization." },
  { title: "MediBook Health", category: "Healthcare", image: healthcareImg, tags: ["React Native", "HIPAA", "Node.js"], description: "HIPAA-compliant patient booking system with telemedicine integration." },
  { title: "PrimeRealty Leads", category: "Real Estate", image: realEstateImg, tags: ["Next.js", "CRM", "SEO"], description: "Real estate lead generation website with AI-powered property matching." },
  { title: "UrbanGear Store", category: "Shopify", image: shopifyImg, tags: ["Shopify Plus", "Custom App", "Analytics"], description: "High-converting Shopify store with custom checkout optimization." },
  { title: "TasteHub Ordering", category: "Food Tech", image: restaurantImg, tags: ["React Native", "Firebase", "Stripe"], description: "Restaurant ordering system with real-time tracking and delivery management." },
  { title: "FitTrack Pro", category: "Mobile App", image: fitnessImg, tags: ["Swift", "Kotlin", "HealthKit"], description: "Fitness tracking app with AI-powered workout recommendations." },
  { title: "Sterling Legal", category: "Corporate", image: legalImg, tags: ["WordPress", "Custom CMS", "SEO"], description: "Premium legal firm website with case management integration." },
];

const PortfolioSection = ({ limit }: { limit?: number }) => {
  const displayed = limit ? projects.slice(0, limit) : projects;

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading
          label="Our Work"
          title="Projects That Deliver"
          description="Real results for real businesses. Every project is built to convert, scale, and dominate."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayed.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group glass rounded-2xl overflow-hidden cursor-pointer hover-glow transition-all duration-500"
            >
              <div className="relative overflow-hidden h-52">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                <span className="absolute top-4 left-4 text-xs px-3 py-1 rounded-full glass text-primary font-medium">
                  {project.category}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs px-2 py-0.5 rounded bg-primary/10 text-primary/80">{tag}</span>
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

export default PortfolioSection;
