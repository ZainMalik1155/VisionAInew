import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import robotImg from "@/assets/hero-robot-speaking.png";

const speechMessages = [
  "We build stunning websites & apps 🚀",
  "AI-powered SEO that ranks you #1 📈",
  "Automate your business with AI 🤖",
  "Digital marketing that converts 💰",
];

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-secondary/5 blur-[120px]" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(hsl(var(--primary) / 0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary) / 0.3) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />

      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
            >
              <Sparkles size={14} className="text-accent" />
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">AI-Powered Digital Solutions</span>
            </motion.div>

            <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6">
              <span className="text-foreground">Build. Scale.</span>
              <br />
              <span className="text-gradient">Dominate with AI.</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg mb-8 leading-relaxed">
              VisionAI builds powerful digital systems for businesses using advanced AI, automation and modern technology.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-primary-foreground font-semibold overflow-hidden hover-glow"
              >
                <span className="relative z-10">Start Your Project</span>
                <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-secondary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full glass text-foreground font-semibold hover:bg-card/60 transition-all duration-300"
              >
                View Our Work
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="relative flex items-center justify-center"
          >
            {/* Speech bubble with rotating messages */}
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.5 }}
              className="absolute -top-4 right-0 lg:right-4 z-20 max-w-[280px]"
            >
              <div className="relative glass-strong rounded-2xl rounded-bl-sm px-5 py-3 border border-primary/30">
                {speechMessages.map((msg, i) => (
                  <motion.p
                    key={i}
                    className="text-sm font-medium text-foreground absolute inset-0 flex items-center px-5 py-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 1, 0] }}
                    transition={{
                      duration: 4,
                      delay: 1.5 + i * 4,
                      repeat: Infinity,
                      repeatDelay: (speechMessages.length - 1) * 4,
                      times: [0, 0.1, 0.85, 1],
                    }}
                  >
                    {msg}
                  </motion.p>
                ))}
                {/* Static first message for layout sizing */}
                <p className="text-sm font-medium text-transparent">{speechMessages[0]}</p>
                {/* Speech bubble tail */}
                <div className="absolute -bottom-2 left-6 w-4 h-4 glass-strong border-b border-l border-primary/30 rotate-[-45deg]" />
              </div>
              {/* Pulsing dot indicator */}
              <motion.div
                className="absolute -right-1 -top-1 w-3 h-3 rounded-full bg-primary"
                animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>

            {/* Robot image with float animation */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <img
                src={robotImg}
                alt="VisionAI Robot Assistant"
                className="w-full max-w-[450px] h-auto drop-shadow-[0_0_40px_hsl(var(--primary)/0.3)]"
              />
              {/* Glow effect behind robot */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-primary/15 blur-[80px] pointer-events-none -z-10" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-secondary/10 blur-[60px] pointer-events-none -z-10" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
