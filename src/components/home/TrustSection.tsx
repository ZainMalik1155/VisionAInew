import { motion } from "framer-motion";

const partners = ["Google", "Meta", "TikTok", "React", "WordPress", "Shopify"];

const PartnerLogo = ({ name }: { name: string }) => (
  <div className="flex items-center justify-center px-8 py-4 mx-4 glass rounded-xl min-w-[160px] group hover-glow cursor-default">
    <span className="font-display text-lg font-semibold text-muted-foreground group-hover:text-primary transition-colors duration-300">
      {name}
    </span>
  </div>
);

const TrustSection = () => {
  const doubled = [...partners, ...partners];

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/20 to-background" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative z-10"
      >
        <p className="text-center text-xs font-medium text-muted-foreground uppercase tracking-[0.3em] mb-8">
          Official Technology Partner With
        </p>
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
          <div className="flex animate-slide-logos">
            {doubled.map((name, i) => (
              <PartnerLogo key={`${name}-${i}`} name={name} />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default TrustSection;
