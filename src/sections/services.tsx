"use client";

import { motion } from "framer-motion";
import { LayoutTemplate, Code, Gauge, CheckCircle2, ArrowRight } from "lucide-react";

const servicesData = [
  {
    icon: <LayoutTemplate className="w-8 h-8 text-primary" />,
    title: "Landing Page Development",
    description: "High-converting, visually stunning one-page websites perfect for product launches, events, or marketing campaigns.",
    price: "From $499",
    features: ["Responsive Design", "SEO Optimized", "Lead Capture Form", "Framer Motion Animations"]
  },
  {
    icon: <Code className="w-8 h-8 text-primary" />,
    title: "Business Website Development",
    description: "Comprehensive multi-page websites tailored for agencies, consultancies, and established businesses.",
    price: "From $1,499",
    features: ["CMS Integration", "Custom Domain Setup", "Analytics Dashboard", "Premium UI/UX Design"]
  },
  {
    icon: <Code className="w-8 h-8 text-primary" />,
    title: "React / Next.js App Development",
    description: "Complex, data-driven web applications and SaaS portals utilizing modern React architectures.",
    price: "Custom",
    features: ["Authentication Flow", "Database Integration", "State Management", "API Development"]
  },
  {
    icon: <Gauge className="w-8 h-8 text-primary" />,
    title: "Website Performance Optimization",
    description: "Deep technical audits and refactoring to achieve 90+ Lighthouse scores and sub-second load times.",
    price: "From $299",
    features: ["Core Web Vitals Audit", "Image Optimization", "Bundle Size Reduction", "Lazy Loading Implementation"]
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 relative bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="flex flex-col md:flex-row gap-12 items-end mb-16">
          <div className="md:w-[60%]">
            <div className="inline-block px-3 py-1 mb-4 border border-border rounded-full bg-background">
              <span className="text-sm font-medium text-primary tracking-wide uppercase">Freelance Services</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black font-display tracking-tight">
              How I can help you
            </h2>
          </div>
          <div className="md:w-[40%]">
            <p className="text-lg text-muted-foreground">
              I partner with ambitious brands and founders to build scalable digital products that prioritize user experience and performance.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {servicesData.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-card flex flex-col border border-border rounded-3xl p-8 lg:p-10 hover:border-primary/50 transition-colors shadow-sm hover:shadow-xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
              
              <div className="flex justify-between items-start mb-6">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                  {service.icon}
                </div>
                <div className="text-right">
                  <span className="text-sm text-muted-foreground font-medium uppercase tracking-wider block mb-1">Starting at</span>
                  <span className="text-2xl font-black text-primary font-display">{service.price}</span>
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-3 text-foreground">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-8">
                {service.description}
              </p>

              <div className="flex-grow">
                <ul className="space-y-3 mb-10">
                  {service.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-3 text-muted-foreground font-medium">
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <a 
                href={`mailto:hello@mohit-dev.com?subject=Inquiry: ${service.title}`}
                className="inline-flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-background border-2 border-border font-bold hover:bg-primary hover:text-white hover:border-primary transition-all duration-300"
              >
                Get a Quote <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
