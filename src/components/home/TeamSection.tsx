import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import teamPhoto from "@/assets/team/team-group.jpg";

const TeamSection = () => {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-radial" />

      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading
          label="Our Team"
          title="The Minds Behind VisionAI"
          description="A world-class team of engineers, designers, and strategists dedicated to your success."
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="glass rounded-2xl overflow-hidden max-w-5xl mx-auto hover-glow"
        >
          <img
            src={teamPhoto}
            alt="VisionAI Team"
            className="w-full h-[420px] object-cover"
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default TeamSection;