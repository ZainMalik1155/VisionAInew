import { motion } from "framer-motion";
import { Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

export const testimonials = [
  { name: "Michael Rodriguez", company: "BuildRight Construction", role: "CEO", rating: 5, text: "VisionAI completely transformed our online presence. Our leads increased by 340% in the first quarter. Absolutely phenomenal work.", industry: "Construction" },
  { name: "Sarah Chen", company: "LuxeStyle Co.", role: "Founder", rating: 5, text: "The e-commerce platform they built is stunning. Our conversion rate jumped from 1.2% to 4.8%. Best investment we've ever made.", industry: "E-Commerce" },
  { name: "David Thompson", company: "DataPulse Analytics", role: "CTO", rating: 5, text: "Their SaaS development expertise is world-class. They built our entire platform in 3 months, and it scales beautifully.", industry: "SaaS" },
  { name: "Jennifer Walsh", company: "Premier Realty Group", role: "Managing Director", rating: 5, text: "The lead generation website they built brings in 50+ qualified leads per week. ROI was visible within the first month.", industry: "Real Estate" },
  { name: "Robert Kim", company: "FreshBite Foods", role: "Owner", rating: 5, text: "Our restaurant ordering system handles 500+ orders daily without any issues. The app is intuitive and our customers love it.", industry: "Food & Beverage" },
  { name: "Amanda Foster", company: "GrowthMetrics Agency", role: "Director", rating: 5, text: "As a marketing agency, we needed a partner who gets performance. VisionAI delivered a site that converts at 3x industry average.", industry: "Marketing" },
  { name: "James Patterson", company: "Sterling & Associates", role: "Senior Partner", rating: 5, text: "Professional, efficient, and incredibly talented. Our law firm website now positions us as the industry leader we are.", industry: "Legal" },
  { name: "Emily Zhang", company: "HealthFirst Clinic", role: "Operations Manager", rating: 5, text: "The booking system streamlined our entire operation. Patient no-shows dropped 60% and staff efficiency improved dramatically.", industry: "Healthcare" },
  { name: "Chris Martinez", company: "AutoFlow Systems", role: "Founder", rating: 5, text: "The AI automation tools they built save us 200+ hours per month. It's like having an extra team member that never sleeps.", industry: "Technology" },
  { name: "Lisa Patel", company: "Bloom Botanicals", role: "CEO", rating: 5, text: "Our Shopify store went from $10K to $150K monthly revenue after VisionAI redesigned everything. Incredible results.", industry: "E-Commerce" },
  { name: "Mark Sullivan", company: "Elite Fitness Co.", role: "Founder", rating: 5, text: "The fitness app they built has 50K+ active users in just 6 months. The UI is beautiful and users keep coming back.", industry: "Fitness" },
  { name: "Rachel Brooks", company: "Skyline Contractors", role: "VP Marketing", rating: 5, text: "VisionAI's SEO strategy got us to page 1 for all our target keywords. Organic traffic increased 500% year over year.", industry: "Construction" },
  { name: "Kevin Nguyen", company: "NexGen Solutions", role: "CTO", rating: 5, text: "The AI chatbot they developed handles 80% of our customer inquiries automatically. Support costs dropped significantly.", industry: "SaaS" },
  { name: "Samantha White", company: "Urban Spaces Design", role: "Creative Director", rating: 5, text: "Not only is our website visually stunning, but the lead capture system works flawlessly. We're booked out 3 months in advance.", industry: "Interior Design" },
  { name: "Daniel Brown", company: "Pacific Coast Ventures", role: "Managing Partner", rating: 5, text: "VisionAI helped us launch our investment platform. The security, speed, and user experience are all top-notch.", industry: "Finance" },
];

const TestimonialsSection = ({ limit }: { limit?: number }) => {
  const displayed = limit ? testimonials.slice(0, limit) : testimonials;

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading
          label="Testimonials"
          title="What Our Clients Say"
          description="Real feedback from real businesses that trusted VisionAI to transform their digital presence."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayed.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-6 transition-all duration-300 hover-glow"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} className="fill-accent text-accent" />
                ))}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground font-display font-bold text-sm">
                  {t.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role} at {t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
