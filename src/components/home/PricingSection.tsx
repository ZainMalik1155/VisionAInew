import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Zap, Rocket, Crown } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const plans = [
  {
    name: "Starter",
    icon: Zap,
    description: "Perfect for small businesses getting started with digital transformation.",
    features: [
      "Custom website (up to 5 pages)",
      "Basic SEO setup",
      "Mobile responsive design",
      "Contact form integration",
      "1 month support",
      "Performance optimization",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Growth",
    icon: Rocket,
    description: "For businesses ready to scale with AI-powered solutions and advanced features.",
    features: [
      "Everything in Starter",
      "AI-powered SEO optimization",
      "Digital marketing setup",
      "Custom web/mobile app",
      "AI chatbot integration",
      "CRM automation",
      "3 months support",
      "Analytics dashboard",
    ],
    cta: "Contact Us",
    popular: true,
  },
  {
    name: "Enterprise",
    icon: Crown,
    description: "Full-scale digital transformation for enterprise-level organizations.",
    features: [
      "Everything in Growth",
      "Custom SaaS platform",
      "Advanced AI/ML solutions",
      "Multi-platform app development",
      "Full marketing management",
      "Dedicated project manager",
      "12 months priority support",
      "Custom integrations",
      "Scalable infrastructure",
    ],
    cta: "Contact Us",
    popular: false,
  },
];

const PricingSection = () => {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-radial" />
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading
          label="Pricing"
          title="Custom Solutions, Transparent Pricing"
          description="Every project is unique. Contact us for a free consultation and custom quote tailored to your business needs."
        />

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              className={`glass rounded-2xl p-8 relative transition-all duration-500 ${
                plan.popular ? "border-primary/50 glow-primary" : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-primary to-secondary text-primary-foreground text-xs font-semibold">
                  Most Popular
                </div>
              )}

              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-4">
                <plan.icon size={22} className="text-primary" />
              </div>

              <h3 className="font-display text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
              <p className="text-muted-foreground text-sm mb-6 leading-relaxed">{plan.description}</p>

              <div className="text-3xl font-display font-bold text-gradient mb-6">Custom Quote</div>

              <ul className="space-y-3 mb-8">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check size={16} className="text-primary shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                to="/contact"
                className={`w-full group relative inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm overflow-hidden transition-all duration-300 ${
                  plan.popular
                    ? "bg-gradient-to-r from-primary to-secondary text-primary-foreground hover-glow"
                    : "glass border border-primary/20 text-foreground hover:border-primary/50"
                }`}
              >
                <span className="relative z-10">{plan.cta}</span>
                <ArrowRight size={16} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                {plan.popular && (
                  <div className="absolute inset-0 bg-gradient-to-r from-secondary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                )}
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-muted-foreground text-sm mt-12"
        >
          All pricing is custom. Contact us at{" "}
          <a href="mailto:info@thevisionai.us" className="text-primary hover:underline">
            info@thevisionai.us
          </a>{" "}
          for a free consultation.
        </motion.p>
      </div>
    </section>
  );
};

export default PricingSection;
