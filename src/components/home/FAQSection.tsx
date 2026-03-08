import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";

const faqs = [
  {
    question: "What services does VisionAI provide?",
    answer: "VisionAI provides a full suite of digital services including custom web development, mobile app development (iOS & Android), AI-powered SEO, digital marketing (Meta, Google, TikTok ads), and intelligent automation solutions including AI chatbots and CRM automation."
  },
  {
    question: "How long does a typical project take?",
    answer: "Project timelines vary based on complexity. A standard website takes 2-4 weeks, while complex SaaS platforms or mobile apps can take 2-4 months. We provide detailed timelines during our initial consultation."
  },
  {
    question: "Do you work with startups or only established businesses?",
    answer: "We work with businesses of all sizes — from early-stage startups to enterprise companies. Our solutions are scalable, so we can build MVPs for startups and enterprise-grade platforms for larger organizations."
  },
  {
    question: "What technologies do you use?",
    answer: "We use modern, industry-leading technologies including React, Next.js, TypeScript, Node.js, Python, React Native, Flutter, AWS, and custom AI/ML models. We choose the best stack for each project's specific needs."
  },
  {
    question: "How does your AI-powered SEO work?",
    answer: "Our AI SEO uses machine learning algorithms to analyze search patterns, optimize content in real-time, identify high-value keywords, and adapt strategies based on performance data. This results in faster rankings and more organic traffic."
  },
  {
    question: "What is your pricing model?",
    answer: "We offer custom pricing based on project scope and requirements. Contact us at info@thevisionai.us for a free consultation and detailed quote tailored to your needs."
  },
  {
    question: "Do you provide ongoing support after project delivery?",
    answer: "Yes, we offer comprehensive post-launch support including maintenance, updates, performance monitoring, and scaling assistance. We're your long-term technology partner, not just a one-time vendor."
  },
  {
    question: "Can you integrate AI into our existing systems?",
    answer: "Absolutely. We specialize in integrating AI solutions into existing workflows — from AI chatbots and automated customer support to intelligent data processing and predictive analytics."
  },
];

const FAQItem = ({ faq, index }: { faq: typeof faqs[0]; index: number }) => {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="glass rounded-2xl overflow-hidden hover-glow transition-all duration-300"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-6 text-left"
      >
        <span className="font-display font-semibold text-foreground pr-4">{faq.question}</span>
        <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
          {open ? <Minus size={16} className="text-primary" /> : <Plus size={16} className="text-primary" />}
        </div>
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <p className="px-6 pb-6 text-muted-foreground text-sm leading-relaxed">{faq.answer}</p>
      </motion.div>
    </motion.div>
  );
};

const FAQSection = () => {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-radial" />
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading
          label="FAQ"
          title="Frequently Asked Questions"
          description="Everything you need to know about working with VisionAI."
        />

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
