import { motion } from "framer-motion";

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
}

const SectionHeading = ({ label, title, description }: SectionHeadingProps) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6 }}
    className="text-center mb-16"
  >
    {label && (
      <span className="inline-block px-4 py-1.5 rounded-full glass text-xs font-medium text-primary uppercase tracking-widest mb-4">
        {label}
      </span>
    )}
    <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
      {title}
    </h2>
    {description && (
      <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
        {description}
      </p>
    )}
  </motion.div>
);

export default SectionHeading;
