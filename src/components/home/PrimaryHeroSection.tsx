import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Globe, Smartphone, Search, Megaphone, Bot } from "lucide-react";

const serviceIcons = [
  { icon: Globe, label: "Web Development" },
  { icon: Smartphone, label: "App Development" },
  { icon: Search, label: "AI Powered SEO" },
  { icon: Megaphone, label: "Digital Marketing" },
  { icon: Bot, label: "Automation & AI" },
];

const PrimaryHeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background">
      {/* Radial glow effects */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/8 blur-[150px]" />
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-secondary/6 blur-[120px]" />
      <div className="absolute top-1/2 right-1/4 w-[300px] h-[300px] rounded-full bg-accent/5 blur-[100px]" />

      {/* Animated neon curved lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" viewBox="0 0 1440 900">
        <defs>
          <filter id="neonGlow1" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="blur1" />
            <feMerge>
              <feMergeNode in="blur1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="neonGlow2" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" result="blur2" />
            <feMerge>
              <feMergeNode in="blur2" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="lineGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(270 80% 60% / 0)" />
            <stop offset="30%" stopColor="hsl(270 80% 60% / 0.6)" />
            <stop offset="70%" stopColor="hsl(320 80% 55% / 0.6)" />
            <stop offset="100%" stopColor="hsl(320 80% 55% / 0)" />
          </linearGradient>
          <linearGradient id="lineGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(320 80% 55% / 0)" />
            <stop offset="20%" stopColor="hsl(320 80% 55% / 0.5)" />
            <stop offset="50%" stopColor="hsl(270 80% 60% / 0.5)" />
            <stop offset="100%" stopColor="hsl(270 80% 60% / 0)" />
          </linearGradient>
        </defs>

        {/* Top curved neon line */}
        <motion.path
          d="M-50,160 C200,80 400,250 720,180 S1100,80 1500,200"
          stroke="url(#lineGrad1)"
          strokeWidth="2.5"
          fill="none"
          filter="url(#neonGlow1)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.5, ease: "easeInOut" }}
        />
        {/* Glow duplicate for extra neon effect */}
        <motion.path
          d="M-50,160 C200,80 400,250 720,180 S1100,80 1500,200"
          stroke="hsl(270 80% 60% / 0.15)"
          strokeWidth="12"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.5, ease: "easeInOut" }}
        />

        {/* Bottom curved neon line */}
        <motion.path
          d="M-50,720 C300,640 500,780 800,700 S1200,620 1500,740"
          stroke="url(#lineGrad2)"
          strokeWidth="2.5"
          fill="none"
          filter="url(#neonGlow2)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.5, delay: 0.4, ease: "easeInOut" }}
        />
        <motion.path
          d="M-50,720 C300,640 500,780 800,700 S1200,620 1500,740"
          stroke="hsl(320 80% 55% / 0.12)"
          strokeWidth="14"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.5, delay: 0.4, ease: "easeInOut" }}
        />

        {/* Left side vertical accent */}
        <motion.path
          d="M80,0 C60,200 120,400 60,600 S100,800 80,900"
          stroke="hsl(270 80% 60% / 0.15)"
          strokeWidth="1.5"
          fill="none"
          filter="url(#neonGlow1)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, delay: 0.8, ease: "easeInOut" }}
        />
        {/* Right side vertical accent */}
        <motion.path
          d="M1360,0 C1380,200 1320,400 1380,600 S1340,800 1360,900"
          stroke="hsl(320 80% 55% / 0.12)"
          strokeWidth="1.5"
          fill="none"
          filter="url(#neonGlow2)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, delay: 1, ease: "easeInOut" }}
        />
      </svg>

      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary/40 bg-primary/10 backdrop-blur-sm mb-8"
        >
          <Sparkles size={14} className="text-primary" />
          <span className="text-xs font-medium text-foreground/80 uppercase tracking-widest">
            AI-Powered Digital Agency
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-6 max-w-5xl mx-auto"
        >
          <span className="text-foreground">Everything that makes</span>
          <br />
          <span className="text-foreground">business </span>
          <span className="text-gradient">intelligent,</span>
          <br />
          <span className="text-foreground">in one place</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          VisionAI connects your web development, app development, AI-powered SEO, digital marketing, and automation — like they were always meant to be.{" "}
          <strong className="text-foreground">One partner, limitless growth.</strong>
        </motion.p>

        {/* Service icons row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-14"
        >
          {serviceIcons.map((service, i) => (
            <motion.div
              key={service.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 + i * 0.1 }}
              whileHover={{ scale: 1.08, y: -6 }}
              className="group flex flex-col items-center gap-3 px-6 py-5 rounded-2xl bg-gradient-to-b from-primary/20 to-secondary/10 border border-primary/30 hover:border-primary/60 cursor-default transition-all duration-300 hover-glow min-w-[130px] backdrop-blur-sm"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/40 to-secondary/40 flex items-center justify-center group-hover:from-primary/60 group-hover:to-secondary/60 transition-all duration-300">
                <service.icon size={22} className="text-foreground" />
              </div>
              <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                {service.label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
        >
          <Link
            to="/contact"
            className="group relative inline-flex items-center gap-2 px-10 py-4 rounded-full border border-foreground/30 text-foreground font-semibold hover:bg-foreground hover:text-background transition-all duration-300"
          >
            <span>Get Started</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default PrimaryHeroSection;
