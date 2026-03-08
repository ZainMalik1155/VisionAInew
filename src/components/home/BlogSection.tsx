import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

import aiFutureImg from "@/assets/blog/ai-future.jpg";
import modernWebImg from "@/assets/blog/modern-websites.jpg";
import aiSeoImg from "@/assets/blog/ai-seo.jpg";
import digitalMktImg from "@/assets/blog/digital-marketing.jpg";
import automationImg from "@/assets/blog/automation.jpg";

export const blogPosts = [
  { title: "The Future of AI in Business: What to Expect in 2026", category: "AI & Technology", image: aiFutureImg, date: "Mar 5, 2026", readTime: "8 min read", excerpt: "Discover how AI is reshaping industries and what your business needs to do to stay competitive in the age of intelligent automation." },
  { title: "Why Modern Websites Convert 3x More Than Traditional Sites", category: "Web Development", image: modernWebImg, date: "Mar 1, 2026", readTime: "6 min read", excerpt: "Learn the key design principles and technical strategies that make modern websites significantly outperform outdated ones." },
  { title: "AI SEO Explained: The Complete Guide for 2026", category: "SEO", image: aiSeoImg, date: "Feb 25, 2026", readTime: "10 min read", excerpt: "Everything you need to know about leveraging AI for search engine optimization, from keyword research to content optimization." },
  { title: "Digital Marketing Trends That Will Dominate 2026", category: "Marketing", image: digitalMktImg, date: "Feb 20, 2026", readTime: "7 min read", excerpt: "From AI-powered ad targeting to immersive experiences, here are the trends shaping digital marketing this year." },
  { title: "How Automation Saves Businesses $100K+ Per Year", category: "Automation", image: automationImg, date: "Feb 15, 2026", readTime: "5 min read", excerpt: "Real case studies of businesses that dramatically cut costs and scaled operations through intelligent automation." },
  { title: "Building Scalable SaaS Platforms: A Technical Deep Dive", category: "Development", image: modernWebImg, date: "Feb 10, 2026", readTime: "12 min read", excerpt: "Architecture patterns, technology choices, and best practices for building SaaS platforms that scale to millions of users." },
  { title: "The ROI of Professional Web Design: A Data-Driven Analysis", category: "Business", image: aiSeoImg, date: "Feb 5, 2026", readTime: "6 min read", excerpt: "Hard numbers showing exactly how professional web design impacts revenue, conversions, and brand perception." },
  { title: "Mobile App Development: Native vs Cross-Platform in 2026", category: "App Development", image: digitalMktImg, date: "Jan 30, 2026", readTime: "9 min read", excerpt: "An honest comparison of native and cross-platform development approaches with real-world performance benchmarks." },
];

const BlogSection = ({ limit }: { limit?: number }) => {
  const displayed = limit ? blogPosts.slice(0, limit) : blogPosts;

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading
          label="Insights"
          title="Latest From Our Blog"
          description="Stay ahead of the curve with insights from our team of experts."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayed.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group glass rounded-2xl overflow-hidden cursor-pointer hover-glow transition-all duration-500"
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                <span className="absolute top-4 left-4 text-xs px-3 py-1 rounded-full glass text-primary font-medium">
                  {post.category}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">{post.title}</h3>
                <p className="text-muted-foreground text-sm line-clamp-2">{post.excerpt}</p>
              </div>
            </motion.article>
          ))}
        </div>

        {limit && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all duration-300"
            >
              View All Articles <ArrowRight size={16} />
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default BlogSection;
