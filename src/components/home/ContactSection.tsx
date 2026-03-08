import { motion } from "framer-motion";
import { Phone, MapPin, Mail, Send } from "lucide-react";
import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", company: "", projectType: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <section className="py-24 relative" id="contact">
      <div className="absolute inset-0 bg-gradient-radial" />
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading
          label="Get In Touch"
          title="Let's Build Something Great"
          description="Ready to transform your business with AI-powered solutions? Let's talk."
        />

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="glass rounded-2xl p-6 flex items-start gap-4 hover-glow transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                <Phone size={20} className="text-primary" />
              </div>
              <div>
                <h4 className="font-display font-semibold text-foreground">Phone</h4>
                <a href="tel:+12052276254" className="text-muted-foreground text-sm hover:text-primary transition-colors">+1 (205) 227 6254</a>
              </div>
            </div>

            <div className="glass rounded-2xl p-6 flex items-start gap-4 hover-glow transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                <Mail size={20} className="text-primary" />
              </div>
              <div>
                <h4 className="font-display font-semibold text-foreground">Email</h4>
                <a href="mailto:info@thevisionai.us" className="text-muted-foreground text-sm hover:text-primary transition-colors">info@thevisionai.us</a>
              </div>
            </div>

            <div className="glass rounded-2xl p-6 flex items-start gap-4 hover-glow transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                <MapPin size={20} className="text-primary" />
              </div>
              <div>
                <h4 className="font-display font-semibold text-foreground">Address</h4>
                <p className="text-muted-foreground text-sm">15003 E 11TH AVE, Unit 1<br />Aurora, Colorado</p>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="glass rounded-2xl h-48 overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" />
              <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: `radial-gradient(circle, hsl(var(--primary)) 1px, transparent 1px)`,
                backgroundSize: '20px 20px'
              }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={32} className="text-primary mx-auto mb-2 animate-float" />
                  <p className="text-sm text-muted-foreground">Aurora, Colorado</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl p-8 space-y-6"
          >
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Name</label>
              <input type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" placeholder="Your name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email</label>
              <input type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" placeholder="your@email.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Company</label>
              <input type="text" value={formData.company} onChange={e => setFormData({ ...formData, company: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" placeholder="Your company" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Project Type</label>
              <select value={formData.projectType} onChange={e => setFormData({ ...formData, projectType: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all">
                <option value="">Select project type</option>
                <option value="web">Web Development</option>
                <option value="app">App Development</option>
                <option value="seo">AI Powered SEO</option>
                <option value="marketing">Digital Marketing</option>
                <option value="automation">Automation & AI</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Message</label>
              <textarea rows={4} value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none" placeholder="Tell us about your project..." />
            </div>
            <button type="submit" className="w-full group relative inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-primary-foreground font-semibold overflow-hidden hover-glow">
              <span className="relative z-10">Send Message</span>
              <Send size={16} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-secondary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
